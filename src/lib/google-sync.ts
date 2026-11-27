import crypto from "node:crypto";

export interface GoogleAppointmentPayload {
  bookingRef: string;
  patientName: string;
  phone: string;
  email?: string;
  departmentName: string;
  doctorName?: string;
  preferredDate: string; // YYYY-MM-DD
  preferredTime: string; // HH:MM (24h IST)
  preferredTimeLabel: string;
  reason?: string;
  status: string;
  calendarEventId?: string | null;
}

export interface GoogleSyncResult {
  configured: boolean;
  mode: "apps_script" | "service_account" | "none";
  sheetSynced: boolean;
  calendarSynced: boolean;
  calendarEventId: string | null;
  detail: string;
}

export function getGoogleSyncConfig() {
  const appsScriptUrl = process.env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL?.trim() || "";
  const webhookSecret = process.env.GOOGLE_WEBHOOK_SECRET?.trim() || "";

  const serviceEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() || "";
  const privateKey = (process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY || "")
    .replace(/\\n/g, "\n")
    .trim();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim() || "";
  const calendarId =
    process.env.GOOGLE_CALENDAR_ID?.trim() || "bbt.healthcare@gmail.com";

  const hasAppsScript = Boolean(
    appsScriptUrl && appsScriptUrl.startsWith("https://script.google.com/")
  );
  const hasServiceAccount = Boolean(
    serviceEmail && privateKey.includes("BEGIN PRIVATE KEY") && (spreadsheetId || calendarId)
  );

  return {
    hasAppsScript,
    hasServiceAccount,
    appsScriptUrl,
    webhookSecret,
    serviceEmail,
    privateKey,
    spreadsheetId,
    calendarId,
    configured: hasAppsScript || hasServiceAccount,
    mode: hasAppsScript
      ? ("apps_script" as const)
      : hasServiceAccount
        ? ("service_account" as const)
        : ("none" as const),
  };
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getServiceAccountAccessToken(
  clientEmail: string,
  privateKey: string
): Promise<string | null> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope:
        "https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/calendar.events",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  );

  const signingInput = `${header}.${claim}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signingInput);
  const signature = base64UrlEncode(signer.sign(privateKey));
  const assertion = `${signingInput}.${signature}`;

  try {
    const res = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion,
      }),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { access_token?: string };
    return json.access_token || null;
  } catch {
    return null;
  }
}

function buildIstIsoRange(dateStr: string, time24: string, durationMin = 30) {
  const [hh, mm] = time24.split(":").map(Number);
  const startIso = `${dateStr}T${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:00+05:30`;

  const totalMin = hh * 60 + mm + durationMin;
  const endH = Math.floor(totalMin / 60) % 24;
  const endM = totalMin % 60;
  const endIso = `${dateStr}T${String(endH).padStart(2, "0")}:${String(endM).padStart(2, "0")}:00+05:30`;

  return { startIso, endIso };
}

export async function syncAppointmentToGoogle(
  payload: GoogleAppointmentPayload
): Promise<GoogleSyncResult> {
  const cfg = getGoogleSyncConfig();

  if (!cfg.configured) {
    return {
      configured: false,
      mode: "none",
      sheetSynced: false,
      calendarSynced: false,
      calendarEventId: null,
      detail:
        "Google Sheet & Calendar sync is not yet configured. Deploy google/apps-script-sync.gs under bbt.healthcare@gmail.com and set GOOGLE_APPS_SCRIPT_WEBHOOK_URL.",
    };
  }

  // Mode 1: Google Apps Script Web App (zero GCP billing, native to bbt.healthcare@gmail.com)
  if (cfg.hasAppsScript) {
    try {
      const res = await fetch(cfg.appsScriptUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        redirect: "follow",
        body: JSON.stringify({
          action: "create",
          secret: cfg.webhookSecret || undefined,
          appointment: payload,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        sheetSynced?: boolean;
        calendarSynced?: boolean;
        calendarEventId?: string | null;
        error?: string;
      };

      if (!res.ok || data.ok === false) {
        return {
          configured: true,
          mode: "apps_script",
          sheetSynced: false,
          calendarSynced: false,
          calendarEventId: null,
          detail:
            data.error ||
            "Google Apps Script webhook responded with an error.",
        };
      }

      return {
        configured: true,
        mode: "apps_script",
        sheetSynced: Boolean(data.sheetSynced ?? true),
        calendarSynced: Boolean(data.calendarSynced ?? true),
        calendarEventId: data.calendarEventId || null,
        detail:
          "Synced to BBT Healthcare Google Sheet and Google Calendar (bbt.healthcare@gmail.com).",
      };
    } catch {
      return {
        configured: true,
        mode: "apps_script",
        sheetSynced: false,
        calendarSynced: false,
        calendarEventId: null,
        detail: "Could not reach Google Apps Script webhook URL.",
      };
    }
  }

  // Mode 2: Direct Google Cloud Service Account API (Sheets v4 + Calendar v3)
  const accessToken = await getServiceAccountAccessToken(
    cfg.serviceEmail,
    cfg.privateKey
  );
  if (!accessToken) {
    return {
      configured: true,
      mode: "service_account",
      sheetSynced: false,
      calendarSynced: false,
      calendarEventId: null,
      detail: "Google Service Account OAuth2 token exchange failed.",
    };
  }

  let calendarSynced = false;
  let calendarEventId: string | null = null;
  let sheetSynced = false;

  // 1. Create Google Calendar event in bbt.healthcare@gmail.com
  if (cfg.calendarId) {
    const { startIso, endIso } = buildIstIsoRange(
      payload.preferredDate,
      payload.preferredTime,
      30
    );
    try {
      const calRes = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(cfg.calendarId)}/events`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            summary: `[${payload.status.toUpperCase()}] ${payload.patientName} — ${payload.departmentName}`,
            location:
              "BBT Healthcare, Opp. GM Infinity, Thirupalya Main Rd, Neotown, Electronic City, Hebbagodi, Bengaluru 560100",
            description: [
              `Booking Ref: ${payload.bookingRef}`,
              `Status: ${payload.status.toUpperCase()}`,
              `Patient: ${payload.patientName}`,
              `Phone: ${payload.phone}`,
              `Email: ${payload.email || "Not provided"}`,
              `Department / Service: ${payload.departmentName}`,
              `Preferred Specialist: ${payload.doctorName || "First Available Specialist"}`,
              `Reason: ${payload.reason || "Not provided"}`,
            ].join("\n"),
            start: { dateTime: startIso, timeZone: "Asia/Kolkata" },
            end: { dateTime: endIso, timeZone: "Asia/Kolkata" },
          }),
        }
      );
      if (calRes.ok) {
        const calJson = (await calRes.json()) as { id?: string };
        calendarSynced = true;
        calendarEventId = calJson.id || null;
      }
    } catch {
      calendarSynced = false;
    }
  }

  // 2. Append row to Google Sheet
  if (cfg.spreadsheetId) {
    try {
      const sheetRes = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(cfg.spreadsheetId)}/values/Appointments!A:L:append?valueInputOption=USER_ENTERED`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            values: [
              [
                payload.bookingRef,
                new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
                payload.status.toUpperCase(),
                payload.preferredDate,
                payload.preferredTimeLabel,
                payload.patientName,
                payload.phone,
                payload.email || "",
                payload.departmentName,
                payload.doctorName || "First Available Specialist",
                payload.reason || "",
                calendarEventId || "",
              ],
            ],
          }),
        }
      );
      sheetSynced = sheetRes.ok;
    } catch {
      sheetSynced = false;
    }
  }

  return {
    configured: true,
    mode: "service_account",
    sheetSynced,
    calendarSynced,
    calendarEventId,
    detail:
      sheetSynced || calendarSynced
        ? `Google Sync complete (Sheet: ${sheetSynced ? "OK" : "Failed"}, Calendar: ${calendarSynced ? "OK" : "Failed"}).`
        : "Google API credentials configured, but sync did not succeed — verify the Sheet and Calendar are shared with your Service Account email.",
  };
}

export async function updateAppointmentInGoogle(params: {
  bookingRef: string;
  status: string;
  patientName: string;
  departmentName: string;
  staffNotes?: string;
  calendarEventId?: string | null;
}): Promise<boolean> {
  const cfg = getGoogleSyncConfig();
  if (!cfg.configured) return false;

  if (cfg.hasAppsScript) {
    try {
      const res = await fetch(cfg.appsScriptUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        redirect: "follow",
        body: JSON.stringify({
          action: "update_status",
          secret: cfg.webhookSecret || undefined,
          appointment: params,
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  if (cfg.hasServiceAccount && params.calendarEventId && cfg.calendarId) {
    const accessToken = await getServiceAccountAccessToken(
      cfg.serviceEmail,
      cfg.privateKey
    );
    if (!accessToken) return false;

    try {
      const res = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(cfg.calendarId)}/events/${encodeURIComponent(params.calendarEventId)}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            summary: `[${params.status.toUpperCase()}] ${params.patientName} — ${params.departmentName}`,
          }),
        }
      );
      return res.ok;
    } catch {
      return false;
    }
  }

  return false;
}

/**
 * Generates a direct "Add to Google Calendar" URL for the patient confirmation screen.
 */
export function buildPatientGoogleCalendarUrl(params: {
  bookingRef: string;
  departmentName: string;
  doctorName?: string;
  preferredDate: string; // YYYY-MM-DD
  preferredTime: string; // HH:MM
}): string {
  const [year, month, day] = params.preferredDate.split("-").map(Number);
  const [hh, mm] = params.preferredTime.split(":").map(Number);

  const startLocal = new Date(Date.UTC(year, month - 1, day, hh - 5, mm - 30));
  const endLocal = new Date(startLocal.getTime() + 30 * 60 * 1000);

  const fmt = (d: Date) =>
    d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: `BBT Healthcare Appointment — ${params.departmentName}`,
    dates: `${fmt(startLocal)}/${fmt(endLocal)}`,
    location:
      "BBT Healthcare, Opp. GM Infinity, Near Kritan Asta Apartment, Thirupalya Main Rd, Neotown, Electronic City, Hebbagodi, Bengaluru 560100",
    details: `Booking Ref: ${params.bookingRef}\nSpecialist: ${params.doctorName || "First Available Specialist"}\nHelpline: +91 91802 84229 / +91 77952 08640`,
  });

  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}
