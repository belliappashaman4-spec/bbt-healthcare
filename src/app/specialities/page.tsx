import { ArrowRight, CalendarCheck } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClinicalIcon } from "@/components/IconMap";
import { JsonLd } from "@/components/JsonLd";
import { getDepartments } from "@/lib/data";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Medical & Surgical Specialities in Hebbagodi, Bengaluru",
  description:
    "Explore all 10 verified clinical and surgical specialities at BBT Healthcare, Hebbagodi: General Physician, Pediatrics, Laparoscopic & Robotic Surgery, Gynecology, Plastic Surgery, Orthopedics, Internal Medicine, Cardiology, ENT, and Urology & Robotic Kidney Transplant.",
  path: "/specialities",
  keywords: [
    "specialities at BBT Healthcare Hebbagodi",
    "multispeciality departments Hebbagodi Bengaluru",
    "surgical specialists Electronic City",
  ],
});

const CATEGORY_ORDER = [
  "Primary & Internal Medicine",
  "Women & Child Care",
  "Specialty Medicine",
  "Surgical & Robotic",
] as const;

export default async function SpecialitiesPage() {
  const departments = await getDepartments();

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          title: "Specialities & Departments — BBT Healthcare, Hebbagodi",
          description:
            "Verified clinical and surgical departments at BBT Healthcare, Hebbagodi, Bengaluru.",
          path: "/specialities",
        })}
      />

      <section className="border-b border-slate-200/80 bg-brand-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Specialities", path: "/specialities" },
            ]}
          />
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">
                10 Verified Departments
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">
                Medical &amp; Surgical Specialities
              </h1>
              <p className="mt-4 text-base text-brand-100/85 sm:text-lg">
                Each speciality at BBT Healthcare, Hebbagodi is supported by
                in-house blood investigations, 12-lead ECG, Minor OT, Pharmacy,
                and Premium Day Care monitoring.
              </p>
            </div>
            <Link
              href="/appointments"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-950 transition hover:bg-brand-50 lg:self-auto"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book Consultation
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6">
          {CATEGORY_ORDER.map((category) => {
            const list = departments.filter((d) => d.category === category);
            if (list.length === 0) return null;

            return (
              <div key={category}>
                <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-3">
                  <h2 className="font-display text-xl font-bold text-ink-950 sm:text-2xl">
                    {category}
                  </h2>
                  <span className="font-mono text-xs font-semibold text-brand-800">
                    {list.length} {list.length === 1 ? "Department" : "Departments"}
                  </span>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((dept) => (
                    <article
                      key={dept.slug}
                      className="clinical-card flex flex-col justify-between rounded-2xl p-6"
                    >
                      <div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-900">
                          <ClinicalIcon name={dept.icon_name} className="h-6 w-6" />
                        </div>
                        <h3 className="mt-4 font-display text-xl font-bold text-ink-950">
                          <Link
                            href={`/specialities/${dept.slug}`}
                            className="hover:text-brand-900"
                          >
                            {dept.name}
                          </Link>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-600">
                          {dept.summary}
                        </p>

                        <ul className="mt-4 space-y-1.5 text-xs text-ink-600">
                          {dept.treatments.slice(0, 3).map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                        <Link
                          href={`/specialities/${dept.slug}`}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-50 px-4 py-2.5 text-xs font-semibold text-brand-900 transition hover:bg-brand-100"
                        >
                          View Details
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <Link
                          href={`/appointments?department=${dept.slug}`}
                          className="rounded-xl bg-brand-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-800"
                        >
                          Book Slot
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
