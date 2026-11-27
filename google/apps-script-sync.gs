/**
 * =============================================================================
 * BBT Healthcare (bbt.healthcare@gmail.com)
 * Google Sheets + Google Calendar Live Appointment Sync Script
 * =============================================================================
 *
 * SETUP INSTRUCTIONS (2 minutes — 100% Free, No API Billing Required):
 * 1. Sign into Google as: bbt.healthcare@gmail.com
 * 2. Create a new Google Sheet named "BBT Healthcare Appointments".
 * 3. Click Extensions -> Apps Script.
 * 4. Delete any existing code in Code.gs and paste this ENTIRE file.
 * 5. (Optional) Change WEBHOOK_SECRET below to a strong random string and set
 *    the same value in GOOGLE_WEBHOOK_SECRET in your .env.local / Vercel env.
 * 6. Click "Save", then click "Deploy" -> "New deployment".
 *    - Type: Web app
 *    - Execute as: Me (bbt.healthcare@gmail.com)
 *    - Who has access: Anyone
 * 7. Authorize permissions for Google Sheets & Google Calendar when prompted.
 * 8. Copy the Web App URL (https://script.google.com/macros/s/.../exec) and set:
 *      GOOGLE_APPS_SCRIPT_WEBHOOK_URL=<that-url>
 *    in .env.local (local) and Vercel Environment Variables (production).
 *
 * Every booking from the website now appears immediately in this Google Sheet
 * AND on bbt.healthcare@gmail.com's Google Calendar!
 */

const SHEET_NAME = "Appointments";
const HOSPITAL_CALENDAR_ID = "primary"; // Uses bbt.healthcare@gmail.com's primary Google Calendar
const HOSPITAL_ADDRESS =
  "BBT Healthcare, Opp. GM Infinity, Near Kritan Asta Apartment, Thirupalya Main Rd, Neotown, Electronic City, Hebbagodi, Bengaluru 560100";

// Optional shared secret (leave empty string "" to skip secret check)
const WEBHOOK_SECRET = "";

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    const headers = [
      "Booking Ref",
      "Booked At (IST)",
      "Status",
      "Appointment Date",
      "Time Slot",
      "Patient Name",
      "Phone",
      "Email",
      "Department / Service",
      "Preferred Doctor",
      "Reason / Notes",
      "Calendar Event ID",
    ];
    sheet.appendRow(headers);
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange
      .setBackground("#1E5F9A")
      .setFontColor("#FFFFFF")
      .setFontWeight("bold");
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, headers.length);
  }
  return sheet;
}

function buildEventDates(dateStr, time24) {
  const start = new Date(dateStr + "T" + time24 + ":00+05:30");
  const end = new Date(start.getTime() + 30 * 60 * 1000); // 30-min OPD slot
  return { start: start, end: end };
}

function statusToCalendarColor(status) {
  const s = String(status || "").toLowerCase();
  if (s === "confirmed") return CalendarApp.EventColor.GREEN;
  if (s === "completed") return CalendarApp.EventColor.BLUE;
  if (s === "rejected" || s === "cancelled") return CalendarApp.EventColor.RED;
  return CalendarApp.EventColor.ORANGE; // pending
}

function statusToRowBackground(status) {
  const s = String(status || "").toLowerCase();
  if (s === "confirmed") return "#ECFDF5";
  if (s === "completed") return "#EFF6FF";
  if (s === "rejected" || s === "cancelled") return "#FEF2F2";
  return "#FFFBEB"; // pending
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");

    if (WEBHOOK_SECRET && body.secret !== WEBHOOK_SECRET) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "Invalid webhook secret." })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const action = body.action || "create";
    const appt = body.appointment || {};
    const sheet = getOrCreateSheet();
    const calendar = CalendarApp.getCalendarById(HOSPITAL_CALENDAR_ID) || CalendarApp.getDefaultCalendar();

    if (action === "create") {
      // Prevent duplicate rows if bulk sync is run twice
      const existingData = sheet.getDataRange().getValues();
      for (let i = 1; i < existingData.length; i++) {
        if (existingData[i][0] === appt.bookingRef) {
          return ContentService.createTextOutput(
            JSON.stringify({
              ok: true,
              sheetSynced: true,
              calendarSynced: true,
              calendarEventId: existingData[i][11] || null,
            })
          ).setMimeType(ContentService.MimeType.JSON);
        }
      }

      const statusUpper = String(appt.status || "pending").toUpperCase();
      const { start, end } = buildEventDates(
        appt.preferredDate,
        appt.preferredTime
      );

      const title =
        "[" + statusUpper + "] " + appt.patientName + " — " + appt.departmentName;
      const description = [
        "Booking Reference: " + appt.bookingRef,
        "Status: " + statusUpper,
        "Patient Name: " + appt.patientName,
        "Phone: " + appt.phone,
        "Email: " + (appt.email || "Not provided"),
        "Department / Service: " + appt.departmentName,
        "Preferred Specialist: " + (appt.doctorName || "First Available Specialist"),
        "Reason: " + (appt.reason || "Not provided"),
      ].join("\n");

      const event = calendar.createEvent(title, start, end, {
        location: HOSPITAL_ADDRESS,
        description: description,
      });
      event.setColor(statusToCalendarColor(appt.status));
      const eventId = event.getId();

      const bookedAtIST = Utilities.formatDate(
        new Date(),
        "Asia/Kolkata",
        "dd-MMM-yyyy hh:mm a"
      );

      sheet.appendRow([
        appt.bookingRef,
        bookedAtIST,
        statusUpper,
        appt.preferredDate,
        appt.preferredTimeLabel || appt.preferredTime,
        appt.patientName,
        appt.phone,
        appt.email || "",
        appt.departmentName,
        appt.doctorName || "First Available Specialist",
        appt.reason || "",
        eventId,
      ]);

      const lastRow = sheet.getLastRow();
      sheet
        .getRange(lastRow, 3)
        .setBackground(statusToRowBackground(appt.status))
        .setFontWeight("bold");

      return ContentService.createTextOutput(
        JSON.stringify({
          ok: true,
          sheetSynced: true,
          calendarSynced: true,
          calendarEventId: eventId,
        })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    if (action === "update_status") {
      const statusUpper = String(appt.status || "pending").toUpperCase();
      const data = sheet.getDataRange().getValues();
      let eventId = appt.calendarEventId || "";

      for (let i = 1; i < data.length; i++) {
        if (data[i][0] === appt.bookingRef) {
          sheet
            .getRange(i + 1, 3)
            .setValue(statusUpper)
            .setBackground(statusToRowBackground(appt.status))
            .setFontWeight("bold");
          if (appt.staffNotes) {
            const existingNotes = data[i][10] ? data[i][10] + " | " : "";
            sheet.getRange(i + 1, 11).setValue(existingNotes + "Staff: " + appt.staffNotes);
          }
          if (!eventId && data[i][11]) {
            eventId = String(data[i][11]);
          }
          break;
        }
      }

      if (eventId) {
        const event = calendar.getEventById(eventId);
        if (event) {
          event.setTitle(
            "[" + statusUpper + "] " + appt.patientName + " — " + appt.departmentName
          );
          event.setColor(statusToCalendarColor(appt.status));
        }
      }

      return ContentService.createTextOutput(
        JSON.stringify({ ok: true, updated: true })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: "Unsupported action." })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
