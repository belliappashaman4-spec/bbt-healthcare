import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { getDepartments, getSiteSettings } from "@/lib/data";
import { VERIFIED_FACILITIES } from "@/lib/hospital-config";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About BBT Healthcare, Hebbagodi | Mission, Care Philosophy & Infrastructure",
  description:
    "Learn about BBT Healthcare in Hebbagodi, Bengaluru — our patient-first care philosophy, 10 verified medical & surgical specialities, Premium Day Care with tertiary monitoring, Minor OT, and diagnostic infrastructure.",
  path: "/about",
  keywords: [
    "about BBT Healthcare Hebbagodi",
    "multispeciality medical centre Hebbagodi",
    "healthcare infrastructure Electronic City Bengaluru",
  ],
});

export default async function AboutPage() {
  const [settings, departments] = await Promise.all([
    getSiteSettings(),
    getDepartments(),
  ]);

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          title: `About ${settings.hospital_name}, ${settings.locality}`,
          description: settings.tagline,
          path: "/about",
        })}
      />

      {/* Page Hero */}
      <section className="border-b border-slate-200/80 bg-brand-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">
              About {settings.hospital_name}
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Thoughtful, coordinated healthcare built for the Hebbagodi
              community
            </h1>
            <p className="mt-4 text-base leading-relaxed text-brand-100/85 sm:text-lg">
              {settings.hospital_name} in {settings.locality}, {settings.city}{" "}
              unites specialist medical and surgical consultations with a calm
              Premium OPD experience, tertiary-monitored Day Care, Trauma Care,
              Minor OT, and complete in-house diagnostics.
            </p>
          </div>
        </div>
      </section>

      {/* Overview & Photo */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-ink-950 sm:text-3xl">
              Bridging everyday accessibility with specialist clinical standards
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-600">
              Patients along the Hebbagodi, Electronic City, and Bommasandra
              corridor often face an unnecessary choice between crowded
              high-volume hospitals and basic clinics lacking diagnostic or
              monitoring infrastructure. {settings.hospital_name} was designed
              to deliver multidisciplinary clinical care in a serene,
              well-organized facility where consultations, blood investigations,
              ECG, nursing procedures, and day-care observation happen
              seamlessly under one roof.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-600">
              Whether visiting for a routine General Physician or Pediatrician
              consultation, seeking minimally invasive Laparoscopic, Robotic,
              Plastic, ENT, or Urological surgical expertise, or requiring
              monitored day-care stabilization, every step prioritizes clinical
              safety and transparent communication.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-[4/4.5] max-h-[520px] max-w-lg overflow-hidden rounded-3xl border border-slate-200 shadow-md">
              <Image
                src="/images/bbt-reception.jpg"
                alt="BBT Healthcare reception desk in Neotown, Electronic City, Hebbagodi, Bengaluru"
                fill
                sizes="(max-width: 1024px) 100vw, 512px"
                className="object-cover object-[center_55%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Philosophy */}
      <section className="border-t border-slate-100 bg-surface-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Our Mission",
                body: "To provide ethical, evidence-based outpatient, day-care, and surgical consultation services to Hebbagodi and neighbouring Bengaluru communities with clarity, compassion, and clinical rigour.",
              },
              {
                icon: Sparkles,
                title: "Our Vision",
                body: "To set a modern benchmark for community-accessible multispeciality care where premium outpatient comfort meets hospital-grade monitoring and minimally invasive surgical pathways.",
              },
              {
                icon: HeartHandshake,
                title: "Patient Care Philosophy",
                body: "Unhurried listening, clear clinical explanations, data privacy, minimal unnecessary delays, and honest guidance — including prompt escalation whenever higher inpatient care is clinically indicated.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="clinical-card rounded-2xl p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-900">
                  <card.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-ink-950">
                  {card.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure & Clinical Capabilities */}
      <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200">
                  <Image
                    src="/images/bbt-observation-ward.jpg"
                    alt="Observation Ward and Tertiary Care Monitoring at BBT Healthcare"
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover object-[center_45%]"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200">
                  <Image
                    src="/images/diagnostics-lab-ecg.jpg"
                    alt="Blood investigation lab and ECG at BBT Healthcare"
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-slate-200 sm:col-span-2">
                  <Image
                    src="/images/surgical-robotic-suite.jpg"
                    alt="Minor OT and minimally invasive surgical environment at BBT Healthcare"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
                Verified Infrastructure &amp; Facilities
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink-950 sm:text-3xl">
                Integrated OPD, Day Care, Minor OT &amp; Diagnostics
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
                Our clinical footprint in Hebbagodi supports{" "}
                {departments.length} specialist departments and{" "}
                {VERIFIED_FACILITIES.length} dedicated acute, day-care,
                diagnostic, and nursing facilities:
              </p>

              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {VERIFIED_FACILITIES.map((fac) => (
                  <li
                    key={fac.id}
                    className="flex items-start gap-2 text-sm text-ink-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-600"
                      aria-hidden="true"
                    />
                    <span>{fac.name}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/facilities"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
                >
                  Explore Facilities
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/appointments"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-ink-800 transition hover:bg-slate-50"
                >
                  <CalendarCheck className="h-4 w-4 text-brand-700" />
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Integrity Notice */}
      <section className="border-t border-slate-100 bg-surface-ivory py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6">
            <ShieldCheck
              className="mt-0.5 h-6 w-6 shrink-0 text-brand-800"
              aria-hidden="true"
            />
            <div className="text-sm leading-relaxed text-ink-600">
              <h3 className="font-display text-base font-bold text-ink-950">
                Editorial &amp; Clinical Transparency Standard
              </h3>
              <p className="mt-1">
                All services and departments listed on this website reflect
                verified capabilities of {settings.hospital_name},{" "}
                {settings.locality}. Individual physician profiles, patient
                reviews, and health packages are published strictly after
                verification by hospital administration. Please see our{" "}
                <Link
                  href="/medical-disclaimer"
                  className="font-semibold text-brand-900 underline"
                >
                  Medical Disclaimer
                </Link>{" "}
                for clinical guidance notice.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
