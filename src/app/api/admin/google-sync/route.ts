import { NextResponse } from "next/server";
import {
  getGoogleSyncConfig,
  syncAppointmentToGoogle,
} from "@/lib/google-sync";
import { DEFAULT_TIME_SLOTS } from "@/lib/hospital-config";
import {
  createSupabaseServiceClient,
  requireHospitalAdmin,
} from "@/lib/supabase/server";

export async function POST() {
  const auth = await requireHospitalAdmin();
  if (!auth.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const googleCfg = getGoogleSyncConfig();
  if (!googleCfg.configured) {
    return NextResponse.json(
      {
        error:
          "Google Sheet & Calendar sync is not configured yet. Set GOOGLE_APPS_SCRIPT_WEBHOOK_URL (recommended) or Google Service Account env vars.",
      },
      { status: 503 }
    );
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json({ error: "DB unavailable" }, { status: 503 });
  }

  const { data: appointments, error } = await supabase
    .from("appointments")
    .select("*")
    .order("preferred_date", { ascending: true })
    .limit(200);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  let syncedCount = 0;
  let failedCount = 0;

  for (const appt of appointments ?? []) {
    if (appt.google_sheet_synced && appt.google_calendar_event_id) {
      continue;
    }

    const slotLabel =
      DEFAULT_TIME_SLOTS.find((s) => s.slot_time === appt.preferred_time)
        ?.slot_label || appt.preferred_time;

    const result = await syncAppointmentToGoogle({
      bookingRef: appt.booking_ref,
      patientName: appt.patient_name,
      phone: appt.phone,
      email: appt.email || "",
      departmentName: appt.department_name,
      doctorName: appt.doctor_name || "First Available Specialist",
      preferredDate: appt.preferred_date,
      preferredTime: appt.preferred_time,
      preferredTimeLabel: slotLabel,
      reason: appt.reason || "",
      status: appt.status,
    });

    if (result.sheetSynced || result.calendarSynced) {
      syncedCount += 1;
      await supabase
        .from("appointments")
        .update({
          google_sheet_synced: result.sheetSynced,
          google_calendar_event_id: result.calendarEventId || "",
        })
        .eq("id", appt.id);
    } else {
      failedCount += 1;
    }
  }

  return NextResponse.json({
    ok: true,
    syncedCount,
    failedCount,
  });
}
