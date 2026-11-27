import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { updateAppointmentInGoogle } from "@/lib/google-sync";
import {
  createSupabaseServiceClient,
  requireHospitalAdmin,
} from "@/lib/supabase/server";

const updateAppointmentSchema = z.object({
  status: z
    .enum(["pending", "confirmed", "rejected", "completed", "cancelled"])
    .optional(),
  staff_notes: z.string().trim().max(500).optional(),
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireHospitalAdmin();
  if (!auth.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = updateAppointmentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid appointment update payload." },
      { status: 400 }
    );
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json({ error: "DB unavailable" }, { status: 503 });
  }

  const { data, error } = await supabase
    .from("appointments")
    .update(parsed.data)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  // Push status update to Hospital Google Sheet & Google Calendar if configured
  await updateAppointmentInGoogle({
    bookingRef: data.booking_ref,
    status: data.status,
    patientName: data.patient_name,
    departmentName: data.department_name,
    staffNotes: parsed.data.staff_notes,
    calendarEventId: data.google_calendar_event_id || null,
  });

  return NextResponse.json({ appointment: data });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireHospitalAdmin();
  if (!auth.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json({ error: "DB unavailable" }, { status: 503 });
  }

  const { error } = await supabase.from("appointments").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ deleted: true });
}
