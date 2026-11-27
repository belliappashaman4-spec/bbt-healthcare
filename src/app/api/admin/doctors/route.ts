import { NextRequest, NextResponse } from "next/server";
import {
  createSupabaseServiceClient,
  requireHospitalAdmin,
} from "@/lib/supabase/server";
import { doctorMutationSchema, slugify } from "@/lib/validation";

export async function POST(request: NextRequest) {
  const auth = await requireHospitalAdmin();
  if (!auth.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = doctorMutationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid doctor details." },
      { status: 400 }
    );
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json({ error: "DB unavailable" }, { status: 503 });
  }

  const payload = {
    ...parsed.data,
    slug: parsed.data.slug || slugify(parsed.data.full_name),
  };

  const { data, error } = await supabase
    .from("doctors")
    .insert(payload)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ doctor: data }, { status: 201 });
}
