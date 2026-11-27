import {
  Activity,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  ShieldAlert,
  Stethoscope,
  UserRound,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ClinicalIcon } from "@/components/IconMap";
import { JsonLd } from "@/components/JsonLd";
import {
  getDepartmentBySlug,
  getDepartments,
  getDoctors,
  getSiteSettings,
} from "@/lib/data";
import { VERIFIED_DEPARTMENTS } from "@/lib/hospital-config";
import {
  buildFaqJsonLd,
  buildPageMetadata,
  buildSpecialtyJsonLd,
  buildWebPageJsonLd,
} from "@/lib/seo";

export async function generateStaticParams() {
  return VERIFIED_DEPARTMENTS.map((dept) => ({ slug: dept.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dept = await getDepartmentBySlug(slug);
  if (!dept) {
    return buildPageMetadata({
      title: "Speciality Not Found",
      description: "Requested department page was not found.",
      path: `/specialities/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: dept.seo_title,
    description: dept.seo_description,
    path: `/specialities/${dept.slug}`,
    keywords: [
      `${dept.short_name} in Hebbagodi`,
      `${dept.short_name} Bengaluru`,
      `${dept.name} near Electronic City`,
      "BBT Healthcare Hebbagodi",
    ],
  });
}

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [dept, allDepartments, doctors, settings] = await Promise.all([
    getDepartmentBySlug(slug),
    getDepartments(),
    getDoctors(slug),
    getSiteSettings(),
  ]);

  if (!dept) notFound();

  const relatedDepartments = allDepartments
    .filter((d) => d.slug !== dept.slug)
    .slice(0, 4);

  return (
    <>
      <JsonLd data={buildSpecialtyJsonLd(dept, settings)} />
      <JsonLd
        data={buildWebPageJsonLd({
          title: dept.seo_title,
          description: dept.seo_description,
          path: `/specialities/${dept.slug}`,
        })}
      />
      {dept.faqs.length > 0 && <JsonLd data={buildFaqJsonLd(dept.faqs)} />}

      {/* Department Hero */}
      <section className="border-b border-slate-200/80 bg-brand-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Specialities", path: "/specialities" },
              { name: dept.short_name, path: `/specialities/${dept.slug}` },
            ]}
          />

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-brand-100">
                <ClinicalIcon name={dept.icon_name} className="h-4 w-4 text-accent-500" />
                {dept.category} · {settings.locality}, {settings.city}
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                {dept.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-100/85 sm:text-lg">
                {dept.summary}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/appointments?department=${dept.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-950 transition hover:bg-brand-50"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  Book {dept.short_name} Appointment
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Contact Reception Desk
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-500">
                  Integrated On-Site Support
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-brand-50">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-500" />
                    Premium OPD Private Consultation Suites
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-500" />
                    In-House Blood Investigations &amp; ECG
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-500" />
                    Tertiary-Monitored Day Care &amp; Minor OT
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-500" />
                    Nursing Services &amp; In-House Pharmacy
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Primary Clinical Content */}
          <div className="space-y-12 lg:col-span-8">
            {/* Introduction */}
            <div>
              <h2 className="font-display text-2xl font-bold text-ink-950">
                Department Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-600">
                {dept.introduction}
              </p>
            </div>

            {/* Treatments & Services */}
            <div className="rounded-3xl border border-slate-200 bg-surface-ivory p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <Stethoscope className="h-5 w-5 text-brand-800" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-ink-950">
                  Treatments &amp; Clinical Services
                </h2>
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {dept.treatments.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white p-3.5 text-sm text-ink-800"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Diagnostic Facilities & Common Conditions */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-brand-800" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-ink-950">
                    Diagnostic Support
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-600">
                  {dept.diagnostics.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-brand-800" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-ink-950">
                    Common Conditions Evaluated
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-600">
                  {dept.conditions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Verified Department Doctors (if published in Admin) */}
            {doctors.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-bold text-ink-950">
                  Specialists in {dept.short_name}
                </h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {doctors.map((doc) => (
                    <div
                      key={doc.id}
                      className="clinical-card rounded-2xl p-5"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-brand-50 text-brand-900">
                          {doc.photo_url ? (
                            <Image
                              src={doc.photo_url}
                              alt={doc.full_name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <UserRound className="h-6 w-6" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold text-ink-950">
                            <Link
                              href={`/doctors/${doc.slug}`}
                              className="hover:text-brand-900"
                            >
                              {doc.full_name}
                            </Link>
                          </h3>
                          <p className="text-xs font-medium text-brand-800">
                            {doc.designation}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-600">
                            {doc.qualifications}
                          </p>
                        </div>
                      </div>
                      <p className="mt-3 text-xs text-ink-600">
                        <strong className="text-ink-800">OPD Timings:</strong>{" "}
                        {doc.consultation_timings}
                      </p>
                      <Link
                        href={`/appointments?department=${dept.slug}&doctor=${doc.id}`}
                        className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-brand-900 py-2 text-xs font-semibold text-white transition hover:bg-brand-800"
                      >
                        Book with {doc.full_name}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Department FAQs */}
            {dept.faqs.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-bold text-ink-950">
                  Frequently Asked Questions
                </h2>
                <div className="mt-4">
                  <FaqAccordion items={dept.faqs} />
                </div>
              </div>
            )}

            {/* Medical Disclaimer */}
            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-xs leading-relaxed text-ink-600">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-800" />
              <p>
                <strong className="text-ink-900">Clinical Notice:</strong>{" "}
                Information on this {dept.short_name} department page is
                provided for patient education and does not constitute a
                diagnosis or personalised medical advice. Consult a qualified
                physician at {settings.hospital_name}, {settings.locality} for
                clinical evaluation. For emergencies, dial 108 immediately.
              </p>
            </div>
          </div>

          {/* Sticky Right Booking Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-3xl border border-brand-900/15 bg-brand-950 p-6 text-white shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-500">
                  Schedule Your Visit
                </p>
                <h3 className="mt-2 font-display text-xl font-bold">
                  Book {dept.short_name} Consultation
                </h3>
                <p className="mt-2 text-sm text-brand-100/80">
                  Reserve a preferred time slot at BBT Healthcare, Hebbagodi
                  with minimal waiting and integrated lab &amp; pharmacy access.
                </p>
                <Link
                  href={`/appointments?department=${dept.slug}`}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-brand-950 transition hover:bg-brand-50"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  Select Date &amp; Time Slot
                </Link>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-surface-ivory p-6">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-900">
                  Other Specialities
                </h3>
                <ul className="mt-4 space-y-2">
                  {relatedDepartments.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/specialities/${other.slug}`}
                        className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-white px-3.5 py-2.5 text-sm font-medium text-ink-800 transition hover:border-brand-700 hover:text-brand-900"
                      >
                        <span>{other.short_name}</span>
                        <ArrowRight className="h-4 w-4 text-brand-700" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/specialities"
                  className="mt-4 inline-block text-xs font-semibold text-brand-900 hover:underline"
                >
                  View all {allDepartments.length} specialities →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
