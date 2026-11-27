import { NextRequest, NextResponse } from "next/server";
import {
  buildPatientGoogleCalendarUrl,
  getGoogleSyncConfig,
  syncAppointmentToGoogle,
} from "@/lib/google-sync";
import {
  DEFAULT_TIME_SLOTS,
  VERIFIED_DEPARTMENTS,
  VERIFIED_FACILITIES,
} from "@/lib/hospital-config";
import { dispatchAppointmentNotifications } from "@/lib/notifications";
import {
  createSupabaseServiceClient,
  isServiceRoleConfigured,
} from "@/lib/supabase/server";
import {
  appointmentSchema,
  checkRateLimit,
  normalizePhone,
} from "@/lib/validation";

function generateBookingRef(dateStr: string): string {
  const compact = dateStr.replace(/-/g, "");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `BBT-${compact}-${rand}`;
}

function getTodayIST(): string {
  const now = new Date();
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const limit = checkRateLimit(`appt:${ip}`, 8, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error:
          "Too many booking attempts from your connection. Please wait a few minutes or call our reception directly.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = appointmentSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Please verify all appointment fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;

  // Reject past dates
  if (input.preferred_date < getTodayIST()) {
    return NextResponse.json(
      { error: "Please select today or a future date for your appointment." },
      { status: 400 }
    );
  }

  const hasSupabase = isServiceRoleConfigured();
  const googleCfg = getGoogleSyncConfig();

  if (!hasSupabase && !googleCfg.configured) {
    return NextResponse.json(
      {
        code: "DATABASE_NOT_CONFIGURED",
        error:
          "Appointment storage is not yet connected. Configure Supabase env vars AND/OR GOOGLE_APPS_SCRIPT_WEBHOOK_URL (from google/apps-script-sync.gs under bbt.healthcare@gmail.com) to enable live bookings.",
      },
      { status: 503 }
    );
  }

  const normalizedPhone = normalizePhone(input.phone);
  const bookingRef = generateBookingRef(input.preferred_date);

  let departmentName =
    VERIFIED_DEPARTMENTS.find((d) => d.slug === input.department_slug)?.name ||
    VERIFIED_FACILITIES.find((f) => f.id === input.department_slug)?.name ||
    input.department_slug;
  let doctorName = "First Available Specialist";
  let slotLabel =
    DEFAULT_TIME_SLOTS.find((s) => s.slot_time === input.preferred_time)
      ?.slot_label || input.preferred_time;
  let createdId: string | null = null;
  let createdStatus = "pending";

  const supabase = hasSupabase ? createSupabaseServiceClient() : null;

  if (supabase) {
    // 1. Check duplicate active booking (same phone + date + time)
    const { data: existingDup } = await supabase
      .from("appointments")
      .select("booking_ref, status")
      .eq("phone", normalizedPhone)
      .eq("preferred_date", input.preferred_date)
      .eq("preferred_time", input.preferred_time)
      .in("status", ["pending", "confirmed"])
      .maybeSingle();

    if (existingDup) {
      return NextResponse.json(
        {
          code: "DUPLICATE_BOOKING",
          error: `An active appointment (${existingDup.booking_ref}) is already registered for this phone number on ${input.preferred_date} at ${input.preferred_time}. Please choose a different slot or contact reception to reschedule.`,
        },
        { status: 409 }
      );
    }

    // 2. Verify slot is not blocked and has capacity
    const dayOfWeek = new Date(`${input.preferred_date}T00:00:00Z`).getUTCDay();
    const { data: slotRules } = await supabase
      .from("appointment_slots")
      .select("*")
      .eq("slot_time", input.preferred_time)
      .or(`specific_date.eq.${input.preferred_date},day_of_week.eq.${dayOfWeek}`);

    const specificRule = (slotRules ?? []).find(
      (r) =>
        r.specific_date === input.preferred_date &&
        (!r.department_slug || r.department_slug === input.department_slug) &&
        (!r.doctor_id || r.doctor_id === input.doctor_id)
    );
    const dowRule = (slotRules ?? []).find(
      (r) =>
        r.specific_date === null &&
        r.day_of_week === dayOfWeek &&
        (!r.department_slug || r.department_slug === input.department_slug) &&
        (!r.doctor_id || r.doctor_id === input.doctor_id)
    );

    const effectiveRule = specificRule ?? dowRule;
    if (effectiveRule?.is_blocked || effectiveRule?.max_bookings === 0) {
      return NextResponse.json(
        {
          error:
            effectiveRule.block_reason ||
            "This time slot is unavailable. Please select another available slot.",
        },
        { status: 409 }
      );
    }

    const maxCapacity = effectiveRule?.max_bookings ?? 3;
    let countQuery = supabase
      .from("appointments")
      .select("id", { count: "exact", head: true })
      .eq("preferred_date", input.preferred_date)
      .eq("preferred_time", input.preferred_time)
      .in("status", ["pending", "confirmed"]);

    if (input.doctor_id) {
      countQuery = countQuery.eq("doctor_id", input.doctor_id);
    } else {
      countQuery = countQuery.eq("department_slug", input.department_slug);
    }

    const { count: bookedCount } = await countQuery;
    if ((bookedCount ?? 0) >= maxCapacity) {
      return NextResponse.json(
        {
          error:
            "That time slot just filled up. Please choose the next available slot.",
        },
        { status: 409 }
      );
    }

    const { data: deptRow } = await supabase
      .from("departments")
      .select("name")
      .eq("slug", input.department_slug)
      .maybeSingle();

    if (deptRow?.name) {
      departmentName = deptRow.name;
    }

    if (input.doctor_id) {
      const { data: docRow } = await supabase
        .from("doctors")
        .select("full_name")
        .eq("id", input.doctor_id)
        .eq("is_active", true)
        .maybeSingle();
      if (docRow?.full_name) {
        doctorName = docRow.full_name;
      }
    }

    if (effectiveRule?.slot_label) {
      slotLabel = effectiveRule.slot_label;
    }

    // 4. Persist booking in PostgreSQL
    const { data: created, error: insertError } = await supabase
      .from("appointments")
      .insert({
        booking_ref: bookingRef,
        patient_name: input.patient_name,
        phone: normalizedPhone,
        email: input.email || "",
        department_slug: input.department_slug,
        department_name: departmentName,
        doctor_id: input.doctor_id || null,
        doctor_name: doctorName,
        preferred_date: input.preferred_date,
        preferred_time: input.preferred_time,
        reason: input.reason || "",
        status: "pending",
      })
      .select("id, booking_ref, status, created_at")
      .single();

    if (insertError) {
      if (insertError.code === "23505") {
        return NextResponse.json(
          {
            code: "DUPLICATE_BOOKING",
            error:
              "You already have an active appointment for this date and time slot.",
          },
          { status: 409 }
        );
      }

      return NextResponse.json(
        { error: "Unable to save your appointment right now. Please try again." },
        { status: 500 }
      );
    }

    createdId = created.id;
    createdStatus = created.status;
  }

  // 5. Sync to Hospital Google Sheet & Google Calendar (bbt.healthcare@gmail.com)
  const googleSync = await syncAppointmentToGoogle({
    bookingRef,
    patientName: input.patient_name,
    phone: normalizedPhone,
    email: input.email || "",
    departmentName,
    doctorName,
    preferredDate: input.preferred_date,
    preferredTime: input.preferred_time,
    preferredTimeLabel: slotLabel,
    reason: input.reason || "",
    status: createdStatus,
  });

  // If operating in Google-only mode (without Supabase), require Google sync to succeed
  if (!supabase && !googleSync.sheetSynced && !googleSync.calendarSynced) {
    return NextResponse.json(
      {
        error:
          googleSync.detail ||
          "Could not save appointment to Google Sheet & Calendar. Please verify your Google sync configuration.",
      },
      { status: 502 }
    );
  }

  // 6. Dispatch configured Email / WhatsApp notifications
  const notifications = await dispatchAppointmentNotifications({
    bookingRef,
    patientName: input.patient_name,
    phone: normalizedPhone,
    email: input.email,
    departmentName,
    doctorName,
    preferredDate: input.preferred_date,
    preferredTimeLabel: slotLabel,
    reason: input.reason,
  });

  // Update sync & notification metadata in Supabase (gracefully handles DBs before migration 002)
  if (supabase && createdId) {
    const updatePayload: Record<string, unknown> = {};
    if (notifications.email.patientSent) {
      updatePayload.notification_email_sent = true;
    }
    if (notifications.whatsapp.sent) {
      updatePayload.notification_whatsapp_sent = true;
    }
    if (Object.keys(updatePayload).length > 0) {
      await supabase
        .from("appointments")
        .update(updatePayload)
        .eq("id", createdId);
    }

    if (googleSync.sheetSynced || googleSync.calendarEventId) {
      await supabase
        .from("appointments")
        .update({
          google_sheet_synced: googleSync.sheetSynced,
          google_calendar_event_id: googleSync.calendarEventId || "",
        })
        .eq("id", createdId);
    }
  }

  const patientCalendarUrl = buildPatientGoogleCalendarUrl({
    bookingRef,
    departmentName,
    doctorName,
    preferredDate: input.preferred_date,
    preferredTime: input.preferred_time,
  });

  return NextResponse.json(
    {
      success: true,
      booking: {
        booking_ref: bookingRef,
        patient_name: input.patient_name,
        department_name: departmentName,
        doctor_name: doctorName,
        preferred_date: input.preferred_date,
        preferred_time: input.preferred_time,
        preferred_time_label: slotLabel,
        status: createdStatus,
      },
      patientCalendarUrl,
      googleSync,
      notifications,
    },
    { status: 201 }
  );
}
