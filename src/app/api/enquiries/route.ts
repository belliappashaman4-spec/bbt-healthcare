import { NextRequest, NextResponse } from "next/server";
import { dispatchEnquiryAdminEmail } from "@/lib/notifications";
import {
  createSupabaseServiceClient,
  isServiceRoleConfigured,
} from "@/lib/supabase/server";
import {
  checkRateLimit,
  enquirySchema,
  normalizePhone,
} from "@/lib/validation";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const limit = checkRateLimit(`enq:${ip}`, 6, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error:
          "Too many enquiry requests. Please wait a few minutes or contact our desk directly.",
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

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Please complete all required fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  if (!isServiceRoleConfigured()) {
    return NextResponse.json(
      {
        code: "DATABASE_NOT_CONFIGURED",
        error:
          "Enquiry storage is not yet connected to Supabase. Configure your Supabase environment variables to enable live enquiry submissions.",
      },
      { status: 503 }
    );
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Database connection unavailable." },
      { status: 503 }
    );
  }

  const input = parsed.data;
  const normalizedPhone = normalizePhone(input.phone);

  const { data, error } = await supabase
    .from("enquiries")
    .insert({
      full_name: input.full_name,
      phone: normalizedPhone,
      email: input.email || "",
      subject: input.subject,
      message: input.message,
      source: input.source,
      status: "new",
    })
    .select("id, created_at")
    .single();

  if (error) {
    return NextResponse.json(
      { error: "Unable to submit your enquiry right now. Please try again." },
      { status: 500 }
    );
  }

  const adminEmailSent = await dispatchEnquiryAdminEmail({
    full_name: input.full_name,
    phone: normalizedPhone,
    email: input.email,
    subject: input.subject,
    message: input.message,
  });

  return NextResponse.json(
    {
      success: true,
      id: data.id,
      adminEmailSent,
    },
    { status: 201 }
  );
}
