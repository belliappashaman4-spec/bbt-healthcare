"use client";

import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Printer,
  ShieldAlert,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  formatPhoneHref,
  formatWhatsAppHref,
  VERIFIED_FACILITIES,
} from "@/lib/hospital-config";
import type {
  AppointmentSlot,
  Department,
  Doctor,
  SiteSettings,
} from "@/types/hospital";

interface AppointmentBookingFormProps {
  departments: Department[];
  doctors: Doctor[];
  settings: SiteSettings;
  initialDepartment?: string;
  initialDoctorId?: string;
}

interface BookingSuccess {
  booking: {
    booking_ref: string;
    patient_name: string;
    department_name: string;
    doctor_name: string;
    preferred_date: string;
    preferred_time: string;
    preferred_time_label: string;
    status: string;
  };
  patientCalendarUrl?: string;
  googleSync?: {
    configured: boolean;
    sheetSynced: boolean;
    calendarSynced: boolean;
    detail: string;
  };
  notifications: {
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
  };
}

function getTodayDateString(): string {
  const now = new Date();
  const offsetMs = 5.5 * 60 * 60 * 1000;
  const ist = new Date(now.getTime() + offsetMs);
  return ist.toISOString().slice(0, 10);
}

export function AppointmentBookingForm({
  departments,
  doctors,
  settings,
  initialDepartment,
  initialDoctorId,
}: AppointmentBookingFormProps) {
  const today = useMemo(() => getTodayDateString(), []);

  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [departmentSlug, setDepartmentSlug] = useState(
    initialDepartment || departments[0]?.slug || "general-physician"
  );
  const [doctorId, setDoctorId] = useState(initialDoctorId || "");
  const [preferredDate, setPreferredDate] = useState(today);
  const [preferredTime, setPreferredTime] = useState("");
  const [reason, setReason] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState(""); // honeypot

  const [slots, setSlots] = useState<AppointmentSlot[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsConfigured, setSlotsConfigured] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingSuccess | null>(null);

  const filteredDoctors = useMemo(
    () => doctors.filter((doc) => doc.department_slug === departmentSlug),
    [doctors, departmentSlug]
  );

  // Reset doctor if selected department changes and doctor does not belong to it
  useEffect(() => {
    if (
      doctorId &&
      !filteredDoctors.some((doc) => doc.id === doctorId)
    ) {
      setDoctorId("");
    }
  }, [doctorId, filteredDoctors]);

  const fetchSlots = useCallback(async () => {
    if (!preferredDate) return;
    setSlotsLoading(true);
    setPreferredTime("");
    try {
      const params = new URLSearchParams({
        date: preferredDate,
        department: departmentSlug,
      });
      if (doctorId) params.set("doctorId", doctorId);

      const res = await fetch(`/api/slots?${params.toString()}`);
      const data = await res.json();
      if (res.ok && Array.isArray(data.slots)) {
        setSlots(data.slots);
        setSlotsConfigured(Boolean(data.configured));
      } else {
        setSlots([]);
      }
    } catch {
      setSlots([]);
    } finally {
      setSlotsLoading(false);
    }
  }, [preferredDate, departmentSlug, doctorId]);

  useEffect(() => {
    fetchSlots();
  }, [fetchSlots]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setErrorCode(null);

    if (!preferredTime) {
      setErrorMessage("Please select an available appointment time slot.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patient_name: patientName,
          phone,
          email,
          department_slug: departmentSlug,
          doctor_id: doctorId || null,
          preferred_date: preferredDate,
          preferred_time: preferredTime,
          reason,
          website_url: websiteUrl,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorCode(data.code || null);
        setErrorMessage(
          data.error || "Unable to complete booking. Please review your details."
        );
        return;
      }

      setConfirmation(data as BookingSuccess);
    } catch {
      setErrorMessage(
        "Network error while submitting your booking. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const phoneHref = formatPhoneHref(settings.phone);

  if (confirmation) {
    const waSummary = formatWhatsAppHref(
      settings.whatsapp_number,
      `Hello ${settings.hospital_name}, I have booked an appointment.\nRef: ${confirmation.booking.booking_ref}\nPatient: ${confirmation.booking.patient_name}\nDepartment: ${confirmation.booking.department_name}\nDate & Time: ${confirmation.booking.preferred_date} at ${confirmation.booking.preferred_time_label}`
    );

    return (
      <div className="rounded-3xl border border-accent-600/25 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-50 text-accent-600">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
              Appointment Request Saved
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink-950">
              Thank you, {confirmation.booking.patient_name}
            </h2>
            <p className="mt-1 text-sm text-ink-600">
              Your request has been logged with BBT Healthcare, Hebbagodi. Our
              reception team will review and confirm your slot shortly.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 rounded-2xl border border-slate-200 bg-surface-ivory p-5 sm:grid-cols-2">
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-ink-500">
              Booking Reference
            </span>
            <p className="mt-1 font-mono text-base font-bold text-brand-900">
              {confirmation.booking.booking_ref}
            </p>
          </div>
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-ink-500">
              Current Status
            </span>
            <p className="mt-1 inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold capitalize text-amber-800 ring-1 ring-amber-600/20">
              {confirmation.booking.status} — Awaiting Desk Confirmation
            </p>
          </div>
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-ink-500">
              Department
            </span>
            <p className="mt-1 text-sm font-semibold text-ink-900">
              {confirmation.booking.department_name}
            </p>
          </div>
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-ink-500">
              Preferred Specialist
            </span>
            <p className="mt-1 text-sm font-semibold text-ink-900">
              {confirmation.booking.doctor_name}
            </p>
          </div>
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-ink-500">
              Date
            </span>
            <p className="mt-1 font-mono text-sm font-semibold text-ink-900">
              {confirmation.booking.preferred_date}
            </p>
          </div>
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-ink-500">
              Time Slot
            </span>
            <p className="mt-1 font-mono text-sm font-semibold text-ink-900">
              {confirmation.booking.preferred_time_label}
            </p>
          </div>
        </div>

        {/* Transparent sync & notification status */}
        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-ink-600 space-y-1.5">
          {confirmation.googleSync && (
            <p>
              <strong className="text-ink-800">
                Hospital Sheet &amp; Calendar:
              </strong>{" "}
              {confirmation.googleSync.detail}
            </p>
          )}
          <p>
            <strong className="text-ink-800">Email confirmation:</strong>{" "}
            {confirmation.notifications.email.detail}
          </p>
          <p>
            <strong className="text-ink-800">WhatsApp automation:</strong>{" "}
            {confirmation.notifications.whatsapp.detail}
          </p>
        </div>

        <div className="no-print mt-6 flex flex-wrap items-center gap-3">
          {confirmation.patientCalendarUrl && (
            <a
              href={confirmation.patientCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Add to Google Calendar
            </a>
          )}
          {waSummary && (
            <a
              href={waSummary}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Share Reference on WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink-800 transition hover:bg-slate-50"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print Summary
          </button>
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setPatientName("");
              setPhone("");
              setEmail("");
              setReason("");
              fetchSlots();
            }}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-brand-900 hover:bg-brand-50"
          >
            Book Another Appointment
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      {/* Emergency distinction alert */}
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-urgent-50 p-4 text-xs leading-relaxed text-urgent-700 sm:text-sm">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div>
          <strong className="font-semibold">
            Routine OPD & Planned Day Care Booking Only:
          </strong>{" "}
          Do not use this online form for life-threatening emergencies. Call{" "}
          <strong>108</strong> immediately or contact our Trauma Care desk
          directly for acute injuries.
        </div>
      </div>

      {!slotsConfigured && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <strong className="font-semibold">
              Backend Connection Pending:
            </strong>{" "}
            Supabase environment variables are not configured yet on this
            instance. You can preview available OPD schedules below; connect
            Supabase (see <code>.env.example</code> and{" "}
            <code>supabase/migrations/001_initial_schema.sql</code>) to persist
            live bookings.
          </div>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div className="space-y-1.5">
            <p className="font-medium">{errorMessage}</p>
            {errorCode === "DATABASE_NOT_CONFIGURED" && (
              <p className="text-xs text-red-700">
                Hospital administrators can configure Supabase credentials in{" "}
                <code>.env.local</code> or Vercel Environment Variables.{" "}
                {phoneHref && (
                  <a href={phoneHref} className="font-semibold underline">
                    Call reception directly
                  </a>
                )}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Website</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <div className="space-y-6">
        {/* Step 1: Patient Information */}
        <div>
          <h2 className="font-display text-lg font-bold text-ink-950">
            1. Patient Contact Details
          </h2>
          <p className="mt-0.5 text-xs text-ink-500">
            We collect only the minimum details needed to confirm your visit.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="patient_name"
                className="block text-sm font-semibold text-ink-800"
              >
                Patient Full Name <span className="text-urgent-600">*</span>
              </label>
              <input
                id="patient_name"
                name="patient_name"
                type="text"
                required
                minLength={2}
                placeholder="e.g., Ramesh Kumar"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink-950 placeholder:text-ink-400 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-semibold text-ink-800"
              >
                Mobile Number <span className="text-urgent-600">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="+91 98XXX XXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink-950 placeholder:text-ink-400 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-ink-800"
              >
                Email Address{" "}
                <span className="font-normal text-ink-500">(optional)</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="patient@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink-950 placeholder:text-ink-400 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
              />
            </div>
          </div>
        </div>

        {/* Step 2: Department & Specialist */}
        <div className="border-t border-slate-100 pt-6">
          <h2 className="font-display text-lg font-bold text-ink-950">
            2. Speciality & Consultant Preference
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="department_slug"
                className="block text-sm font-semibold text-ink-800"
              >
                Department / Service <span className="text-urgent-600">*</span>
              </label>
              <select
                id="department_slug"
                name="department_slug"
                value={departmentSlug}
                onChange={(e) => setDepartmentSlug(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
              >
                <optgroup label="Clinical & Surgical Specialities (10)">
                  {departments.map((dept) => (
                    <option key={dept.slug} value={dept.slug}>
                      {dept.short_name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Day Care, Diagnostics & Clinical Procedures (13)">
                  {VERIFIED_FACILITIES.map((fac) => (
                    <option key={fac.id} value={fac.id}>
                      {fac.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div>
              <label
                htmlFor="doctor_id"
                className="block text-sm font-semibold text-ink-800"
              >
                Preferred Doctor
              </label>
              <select
                id="doctor_id"
                name="doctor_id"
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
              >
                <option value="">First Available Specialist</option>
                {filteredDoctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.full_name} — {doc.qualifications}
                  </option>
                ))}
              </select>
              {filteredDoctors.length === 0 && (
                <p className="mt-1 text-xs text-ink-500">
                  Reception assigns the next available consultant in this
                  speciality.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Step 3: Preferred Date & Live Slot Picker */}
        <div className="border-t border-slate-100 pt-6">
          <h2 className="font-display text-lg font-bold text-ink-950">
            3. Choose Date & Available Time Slot
          </h2>

          <div className="mt-4 max-w-xs">
            <label
              htmlFor="preferred_date"
              className="flex items-center gap-1.5 text-sm font-semibold text-ink-800"
            >
              <Calendar className="h-4 w-4 text-brand-700" aria-hidden="true" />
              Preferred Date <span className="text-urgent-600">*</span>
            </label>
            <input
              id="preferred_date"
              name="preferred_date"
              type="date"
              required
              min={today}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
            />
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-800">
                <Clock className="h-4 w-4 text-brand-700" aria-hidden="true" />
                Available Slots <span className="text-urgent-600">*</span>
              </span>
              {slotsLoading && (
                <span className="inline-flex items-center gap-1.5 text-xs text-ink-500">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Checking live slots…
                </span>
              )}
            </div>

            {!slotsLoading && slots.length === 0 ? (
              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-ink-600">
                No online slots are open for this date (for example, Sunday
                visits are scheduled by direct confirmation). Please pick
                another date or{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-brand-900 underline"
                >
                  contact reception
                </Link>
                .
              </div>
            ) : (
              <div
                role="radiogroup"
                aria-label="Available appointment time slots"
                className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5"
              >
                {slots.map((slot) => {
                  const selected = preferredTime === slot.slot_time;
                  const disabled = !slot.available;
                  return (
                    <button
                      key={slot.slot_time}
                      type="button"
                      disabled={disabled}
                      onClick={() => setPreferredTime(slot.slot_time)}
                      aria-checked={selected}
                      role="radio"
                      title={
                        slot.is_blocked
                          ? slot.block_reason || "Slot unavailable"
                          : disabled
                            ? "Slot full"
                            : "Available"
                      }
                      className={`rounded-xl border px-2.5 py-2.5 text-center font-mono text-xs font-semibold transition ${
                        disabled
                          ? "cursor-not-allowed border-slate-100 bg-slate-100 text-slate-400 line-through"
                          : selected
                            ? "border-brand-900 bg-brand-900 text-white shadow-xs"
                            : "border-slate-200 bg-white text-ink-800 hover:border-brand-700 hover:bg-brand-50"
                      }`}
                    >
                      {slot.slot_label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Step 4: Brief Reason */}
        <div className="border-t border-slate-100 pt-6">
          <label
            htmlFor="reason"
            className="block text-sm font-semibold text-ink-800"
          >
            Brief Reason for Visit{" "}
            <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <textarea
            id="reason"
            name="reason"
            rows={3}
            maxLength={400}
            placeholder="e.g., Routine BP check, knee pain evaluation, surgical follow-up. Please avoid sharing sensitive medical records here."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink-950 placeholder:text-ink-400 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
          />
          <p className="mt-1.5 text-xs text-ink-500">
            By submitting, you agree to our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-brand-800 underline"
            >
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/medical-disclaimer"
              className="font-medium text-brand-800 underline"
            >
              Medical Disclaimer
            </Link>
            .
          </p>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Confirming Slot…
            </>
          ) : (
            <>
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              Confirm Appointment Request
            </>
          )}
        </button>
      </div>
    </form>
  );
}
