import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_TIME_SLOTS } from "@/lib/hospital-config";
import {
  createSupabaseServiceClient,
  isServiceRoleConfigured,
} from "@/lib/supabase/server";
import type { AppointmentSlot } from "@/types/hospital";

function getTodayIST(): string {
  const now = new Date();
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");
  const departmentSlug = searchParams.get("department") || null;
  const doctorId = searchParams.get("doctorId") || null;

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json(
      { error: "Please provide a valid date in YYYY-MM-DD format." },
      { status: 400 }
    );
  }

  const todayIST = getTodayIST();
  if (date < todayIST) {
    return NextResponse.json({
      date,
      configured: isServiceRoleConfigured(),
      slots: [],
      message: "Past dates cannot be booked.",
    });
  }

  const parsedDate = new Date(`${date}T00:00:00Z`);
  const dayOfWeek = parsedDate.getUTCDay(); // 0 = Sun, 1..6 = Mon..Sat

  if (!isServiceRoleConfigured()) {
    const slots: AppointmentSlot[] = DEFAULT_TIME_SLOTS.map((s) => ({
      slot_time: s.slot_time,
      slot_label: s.slot_label,
      max_bookings: 3,
      booked_count: 0,
      available: dayOfWeek !== 0,
      is_blocked: dayOfWeek === 0,
      block_reason:
        dayOfWeek === 0
          ? "Sunday consultations are by prior reception confirmation"
          : undefined,
    }));

    return NextResponse.json({
      date,
      configured: false,
      slots,
    });
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Database client unavailable." },
      { status: 503 }
    );
  }

  // Fetch recurring day-of-week slots + specific-date overrides
  const { data: configuredSlots } = await supabase
    .from("appointment_slots")
    .select("*")
    .or(`specific_date.eq.${date},day_of_week.eq.${dayOfWeek}`)
    .order("slot_time", { ascending: true });

  // Fetch active appointment counts for that date (aggregate only — no patient info returned)
  let apptQuery = supabase
    .from("appointments")
    .select("preferred_time, department_slug, doctor_id")
    .eq("preferred_date", date)
    .in("status", ["pending", "confirmed"]);

  if (doctorId) {
    apptQuery = apptQuery.eq("doctor_id", doctorId);
  } else if (departmentSlug) {
    apptQuery = apptQuery.eq("department_slug", departmentSlug);
  }

  const { data: activeBookings } = await apptQuery;
  const countByTime = new Map<string, number>();
  for (const row of activeBookings ?? []) {
    countByTime.set(
      row.preferred_time,
      (countByTime.get(row.preferred_time) ?? 0) + 1
    );
  }

  // Merge recurring slots and specific-date overrides
  const slotMap = new Map<
    string,
    {
      id?: string;
      slot_time: string;
      slot_label: string;
      max_bookings: number;
      is_blocked: boolean;
      block_reason?: string;
    }
  >();

  // Start with recurring defaults for the day of week
  const recurring = (configuredSlots ?? []).filter(
    (s) =>
      s.specific_date === null &&
      s.day_of_week === dayOfWeek &&
      (!s.department_slug || s.department_slug === departmentSlug) &&
      (!s.doctor_id || s.doctor_id === doctorId)
  );

  if (recurring.length > 0) {
    for (const s of recurring) {
      slotMap.set(s.slot_time, {
        id: s.id,
        slot_time: s.slot_time,
        slot_label: s.slot_label,
        max_bookings: s.max_bookings,
        is_blocked: s.is_blocked,
        block_reason: s.block_reason || undefined,
      });
    }
  } else if (dayOfWeek !== 0) {
    for (const def of DEFAULT_TIME_SLOTS) {
      slotMap.set(def.slot_time, {
        slot_time: def.slot_time,
        slot_label: def.slot_label,
        max_bookings: 3,
        is_blocked: false,
      });
    }
  }

  // Apply specific-date overrides (higher precedence)
  const overrides = (configuredSlots ?? []).filter(
    (s) =>
      s.specific_date === date &&
      (!s.department_slug || s.department_slug === departmentSlug) &&
      (!s.doctor_id || s.doctor_id === doctorId)
  );

  for (const ov of overrides) {
    slotMap.set(ov.slot_time, {
      id: ov.id,
      slot_time: ov.slot_time,
      slot_label: ov.slot_label,
      max_bookings: ov.max_bookings,
      is_blocked: ov.is_blocked,
      block_reason: ov.block_reason || undefined,
    });
  }

  const slots: AppointmentSlot[] = Array.from(slotMap.values())
    .sort((a, b) => a.slot_time.localeCompare(b.slot_time))
    .map((slot) => {
      const bookedCount = countByTime.get(slot.slot_time) ?? 0;
      const available =
        !slot.is_blocked && slot.max_bookings > 0 && bookedCount < slot.max_bookings;
      return {
        id: slot.id,
        slot_time: slot.slot_time,
        slot_label: slot.slot_label,
        max_bookings: slot.max_bookings,
        booked_count: bookedCount,
        available,
        is_blocked: slot.is_blocked,
        block_reason: slot.block_reason,
      };
    });

  return NextResponse.json({
    date,
    configured: true,
    slots,
  });
}
