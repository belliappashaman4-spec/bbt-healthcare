import {
  ArrowRight,
  CalendarCheck,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { getDepartments, getDoctors } from "@/lib/data";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Doctors & Specialist Consultants in Hebbagodi, Bengaluru",
  description:
    "View verified doctors and specialist consultants at BBT Healthcare, Hebbagodi, Bengaluru across General Medicine, Pediatrics, Laparoscopic & Robotic Surgery, Gynecology, Orthopedics, Cardiology, ENT, Plastic Surgery, and Urology.",
  path: "/doctors",
  keywords: [
    "doctors in Hebbagodi Bengaluru",
    "BBT Healthcare doctors",
    "specialist consultants Electronic City",
  ],
});

export default async function DoctorsPage() {
  const [doctors, departments] = await Promise.all([
    getDoctors(),
    getDepartments(),
  ]);

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          title: "Doctors & Consultants — BBT Healthcare, Hebbagodi",
          description:
            "Verified specialist consultants and medical departments at BBT Healthcare, Hebbagodi, Bengaluru.",
          path: "/doctors",
        })}
      />

      <section className="border-b border-slate-200/80 bg-brand-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Doctors", path: "/doctors" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">
              Verified Medical Team
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">
              Our Doctors &amp; Specialist Consultants
            </h1>
            <p className="mt-4 text-base text-brand-100/85 sm:text-lg">
              Every doctor profile published here is verified by BBT Healthcare
              administration for medical qualifications and department
              credentials.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {doctors.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {doctors.map((doc) => {
                const dept = departments.find(
                  (d) => d.slug === doc.department_slug
                );
                return (
                  <article
                    key={doc.id}
                    className="clinical-card flex flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      <div className="flex items-start gap-4">
                        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-brand-50 text-brand-900">
                          {doc.photo_url ? (
                            <Image
                              src={doc.photo_url}
                              alt={doc.full_name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <UserRound className="h-7 w-7" aria-hidden="true" />
                          )}
                        </div>
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                            {dept?.short_name || doc.department_slug}
                          </span>
                          <h2 className="mt-0.5 font-display text-lg font-bold text-ink-950">
                            <Link
                              href={`/doctors/${doc.slug}`}
                              className="hover:text-brand-900"
                            >
                              {doc.full_name}
                            </Link>
                          </h2>
                          <p className="text-xs font-medium text-ink-700">
                            {doc.designation}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-500">
                            {doc.qualifications}
                          </p>
                        </div>
                      </div>

                      {doc.bio && (
                        <p className="mt-4 line-clamp-3 text-sm text-ink-600">
                          {doc.bio}
                        </p>
                      )}

                      <div className="mt-4 space-y-1 text-xs text-ink-600">
                        <p>
                          <strong className="text-ink-800">OPD Timings:</strong>{" "}
                          {doc.consultation_timings}
                        </p>
                        {doc.experience_years ? (
                          <p>
                            <strong className="text-ink-800">Experience:</strong>{" "}
                            {doc.experience_years}+ years
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                      <Link
                        href={`/appointments?department=${doc.department_slug}&doctor=${doc.id}`}
                        className="flex-1 rounded-xl bg-brand-900 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-brand-800"
                      >
                        Book Appointment
                      </Link>
                      <Link
                        href={`/doctors/${doc.slug}`}
                        className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-ink-800 hover:bg-slate-50"
                      >
                        Full Profile
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-900">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Verified Roster Policy
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-bold text-ink-950">
                    Consultant Profiles Published Directly from Hospital Records
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600 sm:text-base">
                    Individual physician profiles, medical registration numbers,
                    and consultation schedules appear here automatically as
                    BBT Healthcare administration publishes verified rosters via
                    the Staff Dashboard. Meanwhile, you can book an appointment
                    directly for any of our 10 active specialities below.
                  </p>
                </div>

                <Link
                  href="/appointments"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  Book by Speciality
                </Link>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {departments.map((dept) => (
                  <div
                    key={dept.slug}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-surface-ivory p-5"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-brand-700">
                        <Stethoscope className="h-3.5 w-3.5" />
                        {dept.category}
                      </div>
                      <h3 className="mt-1.5 font-display text-base font-bold text-ink-950">
                        {dept.name}
                      </h3>
                      <p className="mt-1 text-xs text-ink-600">
                        Consultations available by appointment
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between pt-2 text-xs font-semibold">
                      <Link
                        href={`/specialities/${dept.slug}`}
                        className="text-ink-700 hover:text-brand-900"
                      >
                        Department info
                      </Link>
                      <Link
                        href={`/appointments?department=${dept.slug}`}
                        className="inline-flex items-center gap-1 text-brand-900 hover:underline"
                      >
                        Book slot <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
