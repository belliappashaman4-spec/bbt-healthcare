"use client";

import {
  Activity,
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Droplets,
  HeartPulse,
  Loader2,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { formatPhoneHref, formatWhatsAppHref } from "@/lib/hospital-config";
import type { SiteSettings } from "@/types/hospital";

const METABOLIC_PILLARS = [
  {
    name: "Diabetes Mellitus",
    desc: "HbA1c monitoring, sugar control & complication screening",
    icon: Droplets,
  },
  {
    name: "Hypertension",
    desc: "Blood pressure management, ECG & cardiac risk care",
    icon: HeartPulse,
  },
  {
    name: "Thyroid Disorders",
    desc: "Hypo & hyperthyroidism testing & hormone balance",
    icon: Activity,
  },
  {
    name: "Dyslipidemia",
    desc: "Lipid profile, cholesterol management & preventive care",
    icon: ShieldCheck,
  },
];

export function WelcomePosterModal({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"poster" | "enquire" | "done">("poster");

  // Quick Enquiry form state
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Diabetes Mellitus");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;

    const timer = setTimeout(() => {
      setOpen(true);
    }, 350);

    return () => clearTimeout(timer);
    // Intentionally run once per full page load/refresh so it reappears on every refresh
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function handleClose() {
    setOpen(false);
  }

  async function handleQuickEnquiry(e: React.FormEvent) {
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
          email: "",
          subject: `Metabolic Clinic Enquiry — ${topic}`,
          message:
            notes.trim() ||
            `Requesting callback for ${topic} consultation at BBT Healthcare, Hebbagodi.`,
          source: "welcome_poster_popup",
          website_url: "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit right now. Please call or WhatsApp us.");
        return;
      }
      setMode("done");
    } catch {
      setError("Network error. Please call or WhatsApp our desk directly.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) return null;

  const phoneHref = formatPhoneHref(settings.phone);
  const waHref = formatWhatsAppHref(
    settings.whatsapp_number,
    `Hello ${settings.hospital_name}, I saw your Metabolic Disorders Clinic poster and would like to enquire about ${topic} care.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bbt-poster-title"
      onClick={handleClose}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-ink-950/75 p-3 backdrop-blur-xs sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-white shadow-2xl"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close popup"
          className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink-900 shadow-sm ring-1 ring-slate-200 transition hover:bg-white hover:text-brand-900"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Top Poster Header Banner */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#0D2B4A] via-[#1E5F9A] to-[#0D4675] px-6 pb-6 pt-6 text-white sm:px-8 sm:pt-7">
          <div className="flex flex-wrap items-center gap-3 pr-10">
            <div className="rounded-xl bg-white px-3 py-1.5 shadow-xs">
              <Image
                src="/images/bbt-logo.png"
                alt="BBT Healthcare"
                width={118}
                height={50}
                className="h-8 w-auto object-contain"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00AFEF]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9EE7FF] ring-1 ring-[#00AFEF]/40">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Main Clinical Focus · Hebbagodi
            </span>
          </div>

          <h2
            id="bbt-poster-title"
            className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl"
          >
            Specialized Metabolic Disorders Clinic
          </h2>

          {/* Corporate Expertise Marketing Highlight */}
          <div className="mt-3.5 rounded-2xl border border-[#00AFEF]/35 bg-white/10 p-3.5 backdrop-blur-xs">
            <p className="text-xs font-semibold leading-relaxed text-white sm:text-sm">
              Get corporate hospital expertise from specialists experienced at{" "}
              <span className="text-[#7DE0FF]">
                KIMS, Manipal, Narayana &amp; Kauvery Hospitals
              </span>{" "}
              — right near you and your society at{" "}
              <span className="underline decoration-[#00AFEF] decoration-2 underline-offset-2">
                affordable prices
              </span>
              .
            </p>
          </div>
        </div>

        {/* Poster Body */}
        <div className="p-6 sm:p-7">
          {mode === "poster" && (
            <>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
                Dedicated Care For
              </p>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {METABOLIC_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-surface-ivory p-3.5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-900 text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-bold text-ink-950">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs leading-snug text-ink-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-xl bg-brand-50 px-4 py-2.5 text-xs font-medium text-brand-900">
                <span>✓ In-House Blood Investigations</span>
                <span>✓ 12-Lead ECG</span>
                <span>✓ Premium OPD &amp; Day Care</span>
                <span>✓ BBT Pharma Free Delivery</span>
              </div>

              {/* Primary Action Row */}
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => setMode("enquire")}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Enquire Now
                </button>

                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleClose}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                )}

                <Link
                  href="/appointments?department=internal-medicine"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-ink-800 transition hover:bg-slate-50"
                >
                  <CalendarCheck className="h-4 w-4 text-brand-800" aria-hidden="true" />
                  Book Slot
                </Link>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs text-ink-500">
                <span>
                  Opp. GM Infinity, Thirupalya Main Rd, Neotown, Electronic City
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  className="font-semibold text-ink-700 hover:text-brand-900"
                >
                  Close &amp; Continue →
                </button>
              </div>
            </>
          )}

          {mode === "enquire" && (
            <form onSubmit={handleQuickEnquiry} className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold text-ink-950">
                    Quick Metabolic Clinic Enquiry
                  </h3>
                  <p className="text-xs text-ink-500">
                    Share your contact number — our Hebbagodi care desk will
                    call you back promptly.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMode("poster")}
                  className="text-xs font-semibold text-brand-900 hover:underline"
                >
                  ← Back
                </button>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p>{error}</p>
                    <div className="mt-1.5 flex flex-wrap gap-3 font-semibold">
                      {phoneHref && (
                        <a href={phoneHref} className="underline">
                          Call {settings.phone}
                        </a>
                      )}
                      {waHref && (
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          Message on WhatsApp
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="poster_name"
                    className="block text-xs font-semibold text-ink-800"
                  >
                    Patient Name *
                  </label>
                  <input
                    id="poster_name"
                    type="text"
                    required
                    minLength={2}
                    placeholder="Your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="poster_phone"
                    className="block text-xs font-semibold text-ink-800"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="poster_phone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="poster_topic"
                  className="block text-xs font-semibold text-ink-800"
                >
                  Primary Health Focus
                </label>
                <select
                  id="poster_topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
                >
                  <option>Diabetes Mellitus</option>
                  <option>Hypertension (High BP)</option>
                  <option>Thyroid Disorders</option>
                  <option>Dyslipidemia (Cholesterol)</option>
                  <option>Complete Metabolic Checkup &amp; Consultation</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="poster_notes"
                  className="block text-xs font-semibold text-ink-800"
                >
                  Preferred Time to Call / Brief Note (optional)
                </label>
                <input
                  id="poster_notes"
                  type="text"
                  placeholder="e.g., Morning call preferred / fasting blood test query"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Request Callback
                    </>
                  )}
                </button>
                {phoneHref && (
                  <a
                    href={phoneHref}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-3 font-mono text-xs font-semibold text-brand-900 hover:bg-slate-50"
                  >
                    <Phone className="h-4 w-4" />
                    {settings.phone}
                  </a>
                )}
              </div>
            </form>
          )}

          {mode === "done" && (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#16A34A]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-ink-950">
                Enquiry Submitted!
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-ink-600">
                Thank you, {fullName}. Our BBT Healthcare Hebbagodi care desk
                has received your {topic} enquiry and will reach out shortly.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/metabolic-disorders"
                  onClick={handleClose}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
                >
                  Explore Metabolic Clinic
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-ink-800 hover:bg-slate-50"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
