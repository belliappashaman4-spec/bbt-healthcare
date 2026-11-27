import {
  Award,
  CalendarCheck,
  Clock,
  Globe,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import {
  getDepartmentBySlug,
  getDoctorBySlug,
  getSiteSettings,
} from "@/lib/data";
import { buildPageMetadata, buildPhysicianJsonLd } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = await getDoctorBySlug(slug);
  if (!doctor) {
    return buildPageMetadata({
      title: "Doctor Profile Not Found",
      description: "The requested doctor profile could not be found.",
      path: `/doctors/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${doctor.full_name} — ${doctor.designation} in Hebbagodi`,
    description: `Consult ${doctor.full_name} (${doctor.qualifications}), ${doctor.designation} at BBT Healthcare, Hebbagodi, Bengaluru. View timings and book an OPD slot.`,
    path: `/doctors/${doctor.slug}`,
  });
}

export default async function DoctorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [doctor, settings] = await Promise.all([
    getDoctorBySlug(slug),
    getSiteSettings(),
  ]);

  if (!doctor) notFound();

  const department = await getDepartmentBySlug(doctor.department_slug);
  const deptName = department?.name || doctor.department_slug;

  return (
    <>
      <JsonLd data={buildPhysicianJsonLd(doctor, deptName, settings)} />

      <section className="border-b border-slate-200/80 bg-surface-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Doctors", path: "/doctors" },
              { name: doctor.full_name, path: `/doctors/${doctor.slug}` },
            ]}
          />

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-brand-50 text-brand-900">
                {doctor.photo_url ? (
                  <Image
                    src={doctor.photo_url}
                    alt={doctor.full_name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <UserRound className="h-12 w-12" />
                )}
              </div>

              <div className="flex-1">
                <Link
                  href={`/specialities/${doctor.department_slug}`}
                  className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-900"
                >
                  {deptName}
                </Link>
                <h1 className="mt-2 font-display text-2xl font-extrabold text-ink-950 sm:text-4xl">
                  {doctor.full_name}
                </h1>
                <p className="mt-1 text-base font-semibold text-brand-800">
                  {doctor.designation}
                </p>
                <p className="mt-1 text-sm text-ink-600">
                  {doctor.qualifications}
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-2 text-sm text-ink-700">
                    <Clock className="h-4 w-4 text-brand-700" />
                    <span>{doctor.consultation_timings}</span>
                  </div>
                  {doctor.experience_years ? (
                    <div className="flex items-center gap-2 text-sm text-ink-700">
                      <Award className="h-4 w-4 text-brand-700" />
                      <span>{doctor.experience_years}+ years clinical experience</span>
                    </div>
                  ) : null}
                  {doctor.languages?.length > 0 && (
                    <div className="flex items-center gap-2 text-sm text-ink-700">
                      <Globe className="h-4 w-4 text-brand-700" />
                      <span>{doctor.languages.join(", ")}</span>
                    </div>
                  )}
                  {doctor.registration_number && (
                    <div className="flex items-center gap-2 text-sm text-ink-700">
                      <ShieldCheck className="h-4 w-4 text-accent-600" />
                      <span>Reg. No: {doctor.registration_number}</span>
                    </div>
                  )}
                </div>

                {doctor.bio && (
                  <div className="mt-6 border-t border-slate-100 pt-6">
                    <h2 className="font-display text-lg font-bold text-ink-950">
                      Clinical Background
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600 sm:text-base">
                      {doctor.bio}
                    </p>
                  </div>
                )}

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={`/appointments?department=${doctor.department_slug}&doctor=${doctor.id}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    Book Appointment with {doctor.full_name}
                  </Link>
                  <Link
                    href={`/specialities/${doctor.department_slug}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-ink-800 hover:bg-slate-50"
                  >
                    Explore {department?.short_name || "Department"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
