import { NextResponse } from "next/server";
import { getIntegrationStatus } from "@/lib/notifications";
import {
  createSupabaseServiceClient,
  requireHospitalAdmin,
} from "@/lib/supabase/server";

export async function GET() {
  const auth = await requireHospitalAdmin();
  if (!auth.authorized) {
    return NextResponse.json(
      { error: "Unauthorized admin access." },
      { status: auth.reason === "forbidden" ? 403 : 401 }
    );
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase service client not configured." },
      { status: 503 }
    );
  }

  const [
    appointmentsRes,
    enquiriesRes,
    doctorsRes,
    departmentsRes,
    slotsRes,
    settingsRes,
    reviewsRes,
    packagesRes,
  ] = await Promise.all([
    supabase
      .from("appointments")
      .select("*")
      .order("preferred_date", { ascending: false })
      .order("preferred_time", { ascending: true })
      .limit(200),
    supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200),
    supabase.from("doctors").select("*").order("full_name", { ascending: true }),
    supabase
      .from("departments")
      .select("*")
      .order("display_order", { ascending: true }),
    supabase
      .from("appointment_slots")
      .select("*")
      .order("specific_date", { ascending: true, nullsFirst: false })
      .order("day_of_week", { ascending: true, nullsFirst: false })
      .order("slot_time", { ascending: true }),
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
    supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("health_packages")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  return NextResponse.json({
    admin: auth.adminProfile,
    integrations: getIntegrationStatus(),
    appointments: appointmentsRes.data ?? [],
    enquiries: enquiriesRes.data ?? [],
    doctors: doctorsRes.data ?? [],
    departments: departmentsRes.data ?? [],
    slots: slotsRes.data ?? [],
    settings: settingsRes.data ?? null,
    reviews: reviewsRes.data ?? [],
    healthPackages: packagesRes.data ?? [],
  });
}
