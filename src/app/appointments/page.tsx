import {
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { AppointmentBookingForm } from "@/components/AppointmentBookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { getDepartments, getDoctors, getSiteSettings } from "@/lib/data";
import { formatPhoneHref } from "@/lib/hospital-config";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Book Doctor Appointment in Hebbagodi, Bengaluru | BBT Healthcare",
  description:
    "Book an OPD consultation, surgical evaluation, day-care procedure, or blood investigation & ECG visit at BBT Healthcare, Hebbagodi, Bengaluru. View available time slots online.",
  path: "/appointments",
  keywords: [
    "book doctor appointment Hebbagodi",
    "BBT Healthcare appointment booking",
    "OPD slot booking Electronic City Bengaluru",
  ],
});

export default async function AppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ department?: string; doctor?: string }>;
}) {
  const [params, departments, doctors, settings] = await Promise.all([
    searchParams,
    getDepartments(),
    getDoctors(),
    getSiteSettings(),
  ]);

  const phoneHref = formatPhoneHref(settings.phone);
  const altPhoneHref = formatPhoneHref(settings.emergency_phone);

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          title: "Book Appointment — BBT Healthcare, Hebbagodi",
          description:
            "Online OPD and day-care appointment booking at BBT Healthcare, Hebbagodi, Bengaluru.",
          path: "/appointments",
        })}
      />

      <section className="border-b border-slate-200/80 bg-brand-950 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Book Appointment", path: "/appointments" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">
              Online Slot Reservation
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
              Book an Appointment at BBT Healthcare, Hebbagodi
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-brand-100/85 sm:text-base">
              Choose your speciality, preferred date, and open time slot. Our
              reception confirms your visit promptly so your Premium OPD
              experience stays smooth and unhurried.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-ivory py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12">
          {/* Booking Form */}
          <div className="lg:col-span-8">
            <AppointmentBookingForm
              departments={departments}
              doctors={doctors}
              settings={settings}
              initialDepartment={params.department}
              initialDoctorId={params.doctor}
            />
          </div>

          {/* Side Guidance Column */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-ink-950">
                Before Your Visit
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-600">
                {[
                  "Arrive 10 minutes before your scheduled slot for quick registration.",
                  "Carry previous prescriptions, lab reports, or surgical summaries if relevant.",
                  "Fasting of 8–10 hours is helpful if you plan fasting blood sugar or lipid tests.",
                  "Duplicate active bookings for the same phone number and slot are automatically prevented.",
                ].map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-ink-950">
                Hospital Desk &amp; Hours
              </h2>
              <div className="flex items-start gap-3 text-sm text-ink-600">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                <span>{settings.opd_hours}</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-ink-600">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                <span>{settings.address}</span>
              </div>
              {phoneHref && (
                <div className="flex items-start gap-3 text-sm font-semibold text-brand-900">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                  <div className="space-y-1 font-mono">
                    <a href={phoneHref} className="block hover:underline">
                      {settings.phone}
                    </a>
                    {altPhoneHref &&
                      settings.emergency_phone !== settings.phone && (
                        <a
                          href={altPhoneHref}
                          className="block text-xs font-medium text-ink-700 hover:text-brand-900 hover:underline"
                        >
                          Alt: {settings.emergency_phone}
                        </a>
                      )}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-brand-900/15 bg-brand-50 p-5 text-xs leading-relaxed text-ink-700">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-900" />
              <p>
                <strong className="text-ink-950">Patient Data Privacy:</strong>{" "}
                Your contact information is stored securely with strict access
                controls and is never publicly exposed. Only authorized BBT
                Healthcare staff can view bookings.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
