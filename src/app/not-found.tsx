import { ArrowLeft, CalendarCheck, Stethoscope } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-900">
        <Stethoscope className="h-8 w-8" aria-hidden="true" />
      </div>
      <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-widest text-brand-700">
        Error 404 — Page Not Found
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-600 sm:text-base">
        The link may have moved or been updated. Explore our verified medical
        specialities, facilities, or book an outpatient consultation at BBT
        Healthcare, Hebbagodi.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-ink-900 transition hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/appointments"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          Book Appointment
        </Link>
      </div>
    </section>
  );
}
