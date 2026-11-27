import { CalendarCheck } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { getDepartments } from "@/lib/data";
import { GENERAL_FAQS } from "@/lib/hospital-config";
import { buildFaqJsonLd, buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Frequently Asked Questions | BBT Healthcare, Hebbagodi, Bengaluru",
  description:
    "Find answers to common patient questions about booking OPD appointments, specialities, Premium Day Care monitoring, Trauma Care, Minor OT, Blood Lab, ECG, and Pharmacy at BBT Healthcare, Hebbagodi.",
  path: "/faqs",
});

export default async function FaqsPage() {
  const departments = await getDepartments();
  const departmentFaqs = departments.flatMap((dept) =>
    dept.faqs.map((f) => ({
      category: dept.short_name,
      question: f.question,
      answer: f.answer,
    }))
  );

  const allFaqs = [...GENERAL_FAQS, ...departmentFaqs];

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          title: "Frequently Asked Questions — BBT Healthcare, Hebbagodi",
          description:
            "Answers to common patient questions about BBT Healthcare in Hebbagodi, Bengaluru.",
          path: "/faqs",
        })}
      />
      <JsonLd data={buildFaqJsonLd(allFaqs)} />

      <section className="border-b border-slate-200/80 bg-brand-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "FAQs", path: "/faqs" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">
            Patient Support
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-2xl text-base text-brand-100/85">
            Clear answers about outpatient consultations, surgical pathways,
            day-care monitoring, diagnostics, and visiting BBT Healthcare in
            Hebbagodi.
          </p>
        </div>
      </section>

      <section className="bg-surface-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-12 px-4 sm:px-6">
          <div>
            <h2 className="mb-4 font-display text-2xl font-bold text-ink-950">
              General Hospital &amp; Appointment Questions
            </h2>
            <FaqAccordion items={GENERAL_FAQS} />
          </div>

          <div>
            <h2 className="mb-4 font-display text-2xl font-bold text-ink-950">
              Department &amp; Clinical Service Questions
            </h2>
            <FaqAccordion items={departmentFaqs} />
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-bold text-ink-950">
                Still have a specific question?
              </h3>
              <p className="mt-1 text-sm text-ink-600">
                Reach out to our Hebbagodi reception desk or reserve your OPD
                consultation online.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact#enquiry-form"
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-ink-800 hover:bg-slate-50"
              >
                Ask a Question
              </Link>
              <Link
                href="/appointments"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
              >
                <CalendarCheck className="h-4 w-4" />
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
