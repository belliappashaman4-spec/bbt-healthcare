import { getGoogleSyncConfig } from "@/lib/google-sync";

export interface NotificationDispatchResult {
  email: {
    configured: boolean;
    patientSent: boolean;
    adminSent: boolean;
    detail: string;
  };
  whatsapp: {
    configured: boolean;
    sent: boolean;
    detail: string;
  };
}

interface AppointmentNotificationPayload {
  bookingRef: string;
  patientName: string;
  phone: string;
  email?: string;
  departmentName: string;
  doctorName?: string;
  preferredDate: string;
  preferredTimeLabel: string;
  reason?: string;
}

export function getIntegrationStatus() {
  const google = getGoogleSyncConfig();
  return {
    supabase: Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
        !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-project-ref")
    ),
    supabaseServiceRole: Boolean(
      process.env.SUPABASE_SERVICE_ROLE_KEY &&
        !process.env.SUPABASE_SERVICE_ROLE_KEY.includes("your-supabase")
    ),
    googleSheets: google.configured,
    googleCalendar: google.configured,
    googleSyncMode: google.mode,
    email: Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM),
    whatsappCloudApi: Boolean(
      process.env.WHATSAPP_CLOUD_API_TOKEN &&
        process.env.WHATSAPP_PHONE_NUMBER_ID
    ),
    ga4: Boolean(process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID),
  };
}

async function sendResendEmail(params: {
  to: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) return false;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject: params.subject,
        html: params.html,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function sendWhatsAppCloudConfirmation(
  payload: AppointmentNotificationPayload
): Promise<boolean> {
  const token = process.env.WHATSAPP_CLOUD_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const templateName =
    process.env.WHATSAPP_CONFIRMATION_TEMPLATE_NAME ||
    "appointment_confirmation";

  if (!token || !phoneNumberId) return false;

  const toDigits = payload.phone.replace(/\D/g, "");
  if (toDigits.length < 10) return false;

  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: toDigits,
          type: "template",
          template: {
            name: templateName,
            language: { code: "en" },
            components: [
              {
                type: "body",
                parameters: [
                  { type: "text", text: payload.patientName },
                  { type: "text", text: payload.bookingRef },
                  { type: "text", text: payload.departmentName },
                  {
                    type: "text",
                    text: `${payload.preferredDate} at ${payload.preferredTimeLabel}`,
                  },
                ],
              },
            ],
          },
        }),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function dispatchAppointmentNotifications(
  payload: AppointmentNotificationPayload
): Promise<NotificationDispatchResult> {
  const status = getIntegrationStatus();

  const result: NotificationDispatchResult = {
    email: {
      configured: status.email,
      patientSent: false,
      adminSent: false,
      detail: status.email
        ? "Resend configured."
        : "Email notifications are not yet configured (set RESEND_API_KEY and EMAIL_FROM).",
    },
    whatsapp: {
      configured: status.whatsappCloudApi,
      sent: false,
      detail: status.whatsappCloudApi
        ? "WhatsApp Cloud API configured."
        : "Automated WhatsApp Cloud API is not yet configured (set WHATSAPP_CLOUD_API_TOKEN and WHATSAPP_PHONE_NUMBER_ID).",
    },
  };

  if (status.email) {
    const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;
    if (adminEmail) {
      result.email.adminSent = await sendResendEmail({
        to: adminEmail,
        subject: `[BBT Healthcare] New Appointment Request — ${payload.bookingRef}`,
        html: `
          <h2>New Appointment Booking — BBT Healthcare, Hebbagodi</h2>
          <p><strong>Reference:</strong> ${payload.bookingRef}</p>
          <p><strong>Patient:</strong> ${payload.patientName}</p>
          <p><strong>Phone:</strong> ${payload.phone}</p>
          <p><strong>Email:</strong> ${payload.email || "Not provided"}</p>
          <p><strong>Department:</strong> ${payload.departmentName}</p>
          <p><strong>Preferred Doctor:</strong> ${payload.doctorName || "First Available Specialist"}</p>
          <p><strong>Date & Time:</strong> ${payload.preferredDate} at ${payload.preferredTimeLabel}</p>
          <p><strong>Reason:</strong> ${payload.reason || "Not provided"}</p>
        `,
      });
    }

    if (payload.email) {
      result.email.patientSent = await sendResendEmail({
        to: payload.email,
        subject: `Appointment Request Received (${payload.bookingRef}) — BBT Healthcare, Hebbagodi`,
        html: `
          <h2>Thank you, ${payload.patientName}</h2>
          <p>We have received your appointment request at <strong>BBT Healthcare, Hebbagodi, Bengaluru</strong>.</p>
          <p><strong>Booking Reference:</strong> ${payload.bookingRef}</p>
          <p><strong>Speciality:</strong> ${payload.departmentName}</p>
          <p><strong>Preferred Doctor:</strong> ${payload.doctorName || "First Available Specialist"}</p>
          <p><strong>Requested Slot:</strong> ${payload.preferredDate} at ${payload.preferredTimeLabel}</p>
          <p>Our reception desk will review and confirm your slot shortly. For urgent medical concerns, please contact the hospital directly or call 108 in an emergency.</p>
        `,
      });
    }

    result.email.detail =
      result.email.patientSent || result.email.adminSent
        ? "Email notification dispatched via Resend."
        : "Resend configured, but email delivery failed or recipient missing.";
  }

  if (status.whatsappCloudApi) {
    result.whatsapp.sent = await sendWhatsAppCloudConfirmation(payload);
    result.whatsapp.detail = result.whatsapp.sent
      ? "WhatsApp confirmation dispatched via Meta Cloud API."
      : "WhatsApp Cloud API configured, but message dispatch did not succeed.";
  }

  return result;
}

export async function dispatchEnquiryAdminEmail(enquiry: {
  full_name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
}): Promise<boolean> {
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;
  if (!adminEmail || !process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) {
    return false;
  }

  return sendResendEmail({
    to: adminEmail,
    subject: `[BBT Healthcare] New Website Enquiry — ${enquiry.subject}`,
    html: `
      <h2>New Contact Enquiry — BBT Healthcare, Hebbagodi</h2>
      <p><strong>Name:</strong> ${enquiry.full_name}</p>
      <p><strong>Phone:</strong> ${enquiry.phone}</p>
      <p><strong>Email:</strong> ${enquiry.email || "Not provided"}</p>
      <p><strong>Subject:</strong> ${enquiry.subject}</p>
      <p><strong>Message:</strong> ${enquiry.message}</p>
    `,
  });
}
