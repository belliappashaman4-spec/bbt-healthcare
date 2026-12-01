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
    }, 6000);

    return () => clearTimeout(timer);
    // Intentionally run once per full page load/refresh so it appears after 6 seconds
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
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="bbt-poster-title"
      className="no-print animate-bot-pop fixed bottom-[66px] right-3 z-50 flex max-h-[48dvh] w-[calc(100vw-1.5rem)] max-w-[350px] flex-col overflow-hidden rounded-2xl border border-brand-900/20 bg-white shadow-2xl shadow-brand-950/25 md:bottom-6 md:right-6 md:max-h-[68vh] md:w-[370px]"
    >
      {/* Compact Bot Header */}
      <div className="relative flex shrink-0 items-center justify-between gap-2.5 bg-gradient-to-r from-[#0D2B4A] via-[#1E5F9A] to-[#0D4675] px-3.5 py-2.5 text-white">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="relative shrink-0 rounded-lg bg-white p-1 shadow-xs">
            <Image
              src="/images/bbt-logo.png"
              alt="BBT Healthcare"
              width={64}
              height={28}
              className="h-5 w-auto object-contain"
            />
            <span
              className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0D2B4A]"
              aria-hidden="true"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#9EE7FF]">
                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                BBT Care Assistant
              </span>
              <span className="rounded-full bg-emerald-400/20 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-200">
                Online
              </span>
            </div>
            <h2
              id="bbt-poster-title"
              className="truncate font-display text-sm font-extrabold leading-tight text-white"
            >
              Metabolic Disorders Clinic
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={handleClose}
          aria-label="Close assistant message"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Bot Message Body (fits ~half mobile screen cleanly) */}
      <div className="flex-1 overflow-y-auto p-3.5">
        {mode === "poster" && (
          <>
            {/* Bot Speech Bubble */}
            <div className="rounded-2xl rounded-tl-xs border border-brand-900/10 bg-surface-ivory px-3 py-2.5">
              <p className="text-xs leading-relaxed text-ink-800">
                <strong className="font-semibold text-brand-900">
                  Corporate Hospital Expertise Near You:
                </strong>{" "}
                Consult specialists experienced at{" "}
                <strong className="font-semibold text-ink-950">
                  KIMS, Manipal, Narayana &amp; Kauvery Hospitals
                </strong>{" "}
                at{" "}
                <span className="font-semibold text-brand-900 underline decoration-[#00AFEF] decoration-2 underline-offset-2">
                  affordable prices
                </span>
                .
              </p>
            </div>

            {/* Compact 2x2 Metabolic Chips */}
            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              {METABOLIC_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setTopic(item.name);
                      setMode("enquire");
                    }}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-left transition hover:border-brand-600 hover:bg-brand-50/50"
                  >
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-900 text-white">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <span className="truncate font-display text-[11px] font-bold text-ink-950">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-lg bg-brand-50 px-2.5 py-1.5 text-[10px] font-medium text-brand-900">
              <span>✓ Blood Lab &amp; ECG</span>
              <span>✓ Premium OPD</span>
              <span>✓ Free Pharma Delivery</span>
            </div>

            {/* Compact Bot Action Row */}
            <div className="mt-3 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMode("enquire")}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-900 px-3 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-brand-800"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Enquire Now
              </button>

              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#16A34A] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
              )}

              <Link
                href="/appointments?department=internal-medicine"
                onClick={handleClose}
                className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-2.5 py-2 text-xs font-semibold text-ink-800 transition hover:bg-slate-50"
              >
                <CalendarCheck className="h-3.5 w-3.5 text-brand-800" aria-hidden="true" />
                Book
              </Link>
            </div>
          </>
        )}

        {mode === "enquire" && (
          <form onSubmit={handleQuickEnquiry} className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-xs font-bold text-ink-950">
                Quick Callback Request
              </p>
              <button
                type="button"
                onClick={() => setMode("poster")}
                className="text-[11px] font-semibold text-brand-900 hover:underline"
              >
                ← Back
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-2.5 text-[11px] text-red-800"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <div>
                  <p>{error}</p>
                  <div className="mt-1 flex flex-wrap gap-2.5 font-semibold">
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
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor="poster_name"
                  className="block text-[11px] font-semibold text-ink-800"
                >
                  Name *
                </label>
                <input
                  id="poster_name"
                  type="text"
                  required
                  minLength={2}
                  placeholder="Your name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
                />
              </div>

              <div>
                <label
                  htmlFor="poster_phone"
                  className="block text-[11px] font-semibold text-ink-800"
                >
                  Mobile *
                </label>
                <input
                  id="poster_phone"
                  type="tel"
                  required
                  placeholder="+91 98XXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="poster_topic"
                className="block text-[11px] font-semibold text-ink-800"
              >
                Health Focus
              </label>
              <select
                id="poster_topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-0.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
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
                className="block text-[11px] font-semibold text-ink-800"
              >
                Note (optional)
              </label>
              <input
                id="poster_notes"
                type="text"
                placeholder="Preferred callback time or query"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
              />
            </div>

            <div className="flex items-center gap-2 pt-0.5">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-brand-800 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    Request Callback
                  </>
                )}
              </button>
              {phoneHref && (
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-2 font-mono text-[11px] font-semibold text-brand-900 hover:bg-slate-50"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call
                </a>
              )}
            </div>
          </form>
        )}

        {mode === "done" && (
          <div className="py-2 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#16A34A]">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <h3 className="mt-2 font-display text-base font-bold text-ink-950">
              Enquiry Submitted!
            </h3>
            <p className="mt-1 text-xs text-ink-600">
              Thank you, {fullName}. Our Hebbagodi care desk received your{" "}
              {topic} request and will call back shortly.
            </p>
            <div className="mt-3.5 flex items-center justify-center gap-2">
              <Link
                href="/metabolic-disorders"
                onClick={handleClose}
                className="inline-flex items-center gap-1 rounded-xl bg-brand-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-800"
              >
                Metabolic Clinic
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-ink-800 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
