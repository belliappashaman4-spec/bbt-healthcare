"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function ContactEnquiryForm({ source = "contact_page" }: { source?: string }) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General OPD / Service Enquiry");
  const [message, setMessage] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          phone,
          email,
          subject,
          message,
          source,
          website_url: websiteUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit your enquiry.");
        return;
      }
      setSubmitted(true);
      setFullName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Network error while sending enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-accent-600/25 bg-accent-50/50 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-accent-600" />
          <div>
            <h3 className="font-display text-lg font-bold text-ink-950">
              Enquiry Received
            </h3>
            <p className="mt-1 text-sm text-ink-700">
              Thank you for contacting BBT Healthcare, Hebbagodi. Our front-desk
              team has received your enquiry and will respond shortly.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 text-sm font-semibold text-brand-900 underline"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <h2 className="font-display text-xl font-bold text-ink-950">
        Send an Enquiry
      </h2>
      <p className="mt-1 text-sm text-ink-600">
        Questions about OPD timings, blood tests, day-care procedures, or
        specialist consultations? Write to our desk.
      </p>

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          name="website_url"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enq_name"
            className="block text-sm font-semibold text-ink-800"
          >
            Your Name <span className="text-urgent-600">*</span>
          </label>
          <input
            id="enq_name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full name"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
          />
        </div>

        <div>
          <label
            htmlFor="enq_phone"
            className="block text-sm font-semibold text-ink-800"
          >
            Phone Number <span className="text-urgent-600">*</span>
          </label>
          <input
            id="enq_phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
          />
        </div>

        <div>
          <label
            htmlFor="enq_email"
            className="block text-sm font-semibold text-ink-800"
          >
            Email <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <input
            id="enq_email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
          />
        </div>

        <div>
          <label
            htmlFor="enq_subject"
            className="block text-sm font-semibold text-ink-800"
          >
            Topic <span className="text-urgent-600">*</span>
          </label>
          <select
            id="enq_subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
          >
            <option>General OPD / Service Enquiry</option>
            <option>Surgical / Robotic Consultation Query</option>
            <option>Day Care / Minor OT / Nursing</option>
            <option>Blood Investigations & ECG</option>
            <option>Health Screening Enquiry</option>
            <option>Feedback / Other</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="enq_message"
            className="block text-sm font-semibold text-ink-800"
          >
            Message <span className="text-urgent-600">*</span>
          </label>
          <textarea
            id="enq_message"
            rows={4}
            required
            minLength={10}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How can our team assist you? Please do not share sensitive medical records in this general form."
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
          />
        </div>
      </div>

      <p className="mt-3 text-xs text-ink-500">
        Need a confirmed doctor slot?{" "}
        <Link
          href="/appointments"
          className="font-semibold text-brand-800 underline"
        >
          Book an appointment directly →
        </Link>
      </p>

      <button
        type="submit"
        disabled={submitting}
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Enquiry
          </>
        )}
      </button>
    </form>
  );
}
