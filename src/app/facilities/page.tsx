import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClinicalIcon } from "@/components/IconMap";
import { JsonLd } from "@/components/JsonLd";
import { getDepartments } from "@/lib/data";
import { VERIFIED_FACILITIES } from "@/lib/hospital-config";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title:
    "All 23 Facilities & Clinical Services | BBT Healthcare, Hebbagodi, Bengaluru",
  description:
    "Explore all 23 verified specialist departments, acute care, day-care, diagnostic, and procedural facilities at BBT Healthcare, Hebbagodi: Trauma Care, Minor OT Cases, Premium Day Care with Tertiary Care Monitoring, Premium OPD, Blood Investigation Facility, ECG, Nursing Service, Pharmacy, Oxygen Therapy, Nebulization with Oxygen Therapy, Gastric Lavage, Foley's Catheterization, and 10 Medical & Surgical Specialities.",
  path: "/facilities",
  keywords: [
    "BBT Healthcare Hebbagodi facilities",
    "day care facility Hebbagodi",
    "minor OT cases Hebbagodi Bengaluru",
    "blood investigation facility and ECG Hebbagodi",
    "trauma care near Electronic City",
    "oxygen therapy nebulization Hebbagodi",
    "gastric lavage Hebbagodi",
    "Foley's catheterization Bengaluru",
  ],
});

const GROUPS = [
  {
    id: "emergency",
    category: "Emergency & Acute Care" as const,
    heading: "Trauma Care & Minor OT Cases",
    subtitle:
      "Rapid clinical triage, acute stabilisation, and sterile outpatient surgical procedures.",
  },
  {
    id: "daycare",
    category: "Day Care & Monitoring" as const,
    heading: "Premium OPD, Day Care & Tertiary Care Monitoring",
    subtitle:
      "Calm recovery bays equipped for continuous vital signs monitoring and unhurried outpatient care.",
  },
  {
    id: "diagnostics",
    category: "Diagnostics & Support" as const,
    heading: "Blood Investigation Facility, ECG, Nursing Service & Pharmacy",
    subtitle:
      "Prompt blood tests, resting 12-lead ECG, skilled clinical nursing, and in-house prescription dispensing.",
  },
  {
    id: "procedures",
    category: "Clinical Procedures" as const,
    heading: "Oxygen Therapy, Nebulization, Gastric Lavage & Foley's Catheterization",
    subtitle:
      "Supervised respiratory, acute gastric, and sterile urological bedside clinical procedures.",
  },
];

export default async function FacilitiesPage() {
  const departments = await getDepartments();
  const totalCount = departments.length + VERIFIED_FACILITIES.length;

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          title: "All Facilities & Clinical Services — BBT Healthcare, Hebbagodi",
          description:
            "Verified Trauma Care, Minor OT, Premium Day Care with Tertiary Monitoring, Blood Lab, ECG, Nursing, Pharmacy, bedside procedures, and 10 specialist consultations.",
          path: "/facilities",
        })}
      />

      <section className="border-b border-slate-200/80 bg-brand-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Facilities & Services", path: "/facilities" },
            ]}
          />
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">
                {totalCount} Verified Facilities &amp; Specialist Services
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">
                Facilities, Clinical Procedures &amp; Specialist Care
              </h1>
              <p className="mt-4 text-base text-brand-100/85 sm:text-lg">
                Everything patients in Hebbagodi need under one roof — 10
                specialist medical and surgical consultants alongside 13 acute,
                day-care, diagnostic, nursing, pharmacy, and procedural
                facilities.
              </p>
            </div>
            <Link
              href="/appointments"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-950 transition hover:bg-brand-50 lg:self-auto"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book Facility / OPD Visit
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency notice */}
      <section className="border-b border-red-200 bg-urgent-50 py-4">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 text-xs text-urgent-700 sm:px-6 sm:text-sm">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>
            <strong className="font-semibold">
              Emergency vs. Day Care Clarity:
            </strong>{" "}
            Trauma Care and acute stabilisation services are provided for prompt
            assessment and initial management. For life-threatening emergencies
            requiring immediate 24/7 ICU or major emergency surgery, dial{" "}
            <strong>108</strong> immediately.
          </p>
        </div>
      </section>

      {/* Visual Highlights */}
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3">
          {[
            {
              img: "/images/bbt-observation-ward.jpg",
              label: "Observation Ward, Premium Day Care & Tertiary Monitoring",
            },
            {
              img: "/images/surgical-robotic-suite.jpg",
              label: "Minor OT Cases & Laparoscopic / Robotic Consultations",
            },
            {
              img: "/images/diagnostics-lab-ecg.jpg",
              label: "Blood Investigation Facility & 12-Lead ECG",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-surface-ivory"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={item.img}
                  alt={item.label}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <p className="px-4 py-3 text-xs font-semibold text-ink-800">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Grouped Facilities Sections (All 13) */}
      <section className="bg-surface-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6">
          {GROUPS.map((group) => {
            const items = VERIFIED_FACILITIES.filter(
              (f) => f.category === group.category
            );
            return (
              <div key={group.id} id={group.id} className="scroll-mt-28">
                <div className="max-w-3xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
                    {group.category}
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-bold text-ink-950 sm:text-3xl">
                    {group.heading}
                  </h2>
                  <p className="mt-2 text-sm text-ink-600 sm:text-base">
                    {group.subtitle}
                  </p>
                </div>

                <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((fac) => (
                    <article
                      key={fac.id}
                      className="clinical-card flex flex-col justify-between rounded-2xl p-6"
                    >
                      <div>
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-900">
                          <ClinicalIcon name={fac.icon_name} className="h-5 w-5" />
                        </div>
                        <h3 className="mt-4 font-display text-lg font-bold text-ink-950">
                          {fac.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-600">
                          {fac.summary}
                        </p>
                        <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                          {fac.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-2 text-xs text-ink-700"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 border-t border-slate-100 pt-4">
                        <Link
                          href={`/appointments?department=${fac.id}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-900 hover:underline"
                        >
                          Book / Schedule {fac.name}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}

          {/* All 10 Specialist Consultants Section */}
          <div id="specialists" className="scroll-mt-28 border-t border-slate-200 pt-14">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
                  Specialist Medical &amp; Surgical Departments
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-ink-950 sm:text-3xl">
                  10 Specialist Consultants Available at BBT Healthcare
                </h2>
                <p className="mt-2 text-sm text-ink-600 sm:text-base">
                  Consult experienced specialists directly in our Premium OPD
                  suites with integrated diagnostic and day-care support.
                </p>
              </div>
              <Link
                href="/specialities"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-900 hover:underline"
              >
                Full Specialities Directory
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {departments.map((dept) => (
                <Link
                  key={dept.slug}
                  href={`/specialities/${dept.slug}`}
                  className="clinical-card group flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-900 transition group-hover:bg-brand-900 group-hover:text-white">
                      <ClinicalIcon name={dept.icon_name} className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3.5 font-display text-sm font-bold text-ink-950 group-hover:text-brand-900">
                      {dept.short_name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-ink-600">
                      {dept.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-800">
                    View details <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
