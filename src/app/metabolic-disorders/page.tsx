import {
  Activity,
  CalendarCheck,
  CheckCircle2,
  Droplets,
  HeartPulse,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { getSiteSettings } from "@/lib/data";
import { formatPhoneHref, formatWhatsAppHref } from "@/lib/hospital-config";
import { buildFaqJsonLd, buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

const METABOLIC_CONDITIONS = [
  {
    icon: Droplets,
    name: "Diabetes Mellitus",
    subtitle: "Type 2, Type 1 & Gestational Diabetes Care",
    summary:
      "Structured glycemic control combining physician-guided medication plans, HbA1c and fasting/post-prandial blood sugar tracking, renal & retinal risk screening, and practical Indian dietary counselling.",
    highlights: [
      "In-house Fasting, PPBS & HbA1c blood investigations",
      "Medication & insulin titration with regular follow-ups",
      "Kidney, nerve & cardiovascular complication monitoring",
    ],
  },
  {
    icon: HeartPulse,
    name: "Hypertension (High Blood Pressure)",
    subtitle: "Preventive & Resistant Blood Pressure Management",
    summary:
      "Comprehensive hypertension evaluation and long-term control backed by on-site 12-lead ECG, Cardiology & Internal Medicine specialists, and monitored day-care stabilisation when BP spikes occur.",
    highlights: [
      "Accurate BP profiling & cardiac risk stratification",
      "On-site resting 12-lead ECG & renal/electrolyte blood tests",
      "Monitored Day Care observation for acute BP elevations",
    ],
  },
  {
    icon: Activity,
    name: "Thyroid Disorders",
    subtitle: "Hypothyroidism, Hyperthyroidism & Pregnancy Thyroid Care",
    summary:
      "Clear diagnosis and steady hormonal management for fatigue, weight changes, irregular cycles, hair fall, and thyroid imbalances across adults, women, and expectant mothers.",
    highlights: [
      "In-house TSH, Free T3 & Free T4 blood testing",
      "Careful dose titration for sustained symptom relief",
      "Coordinated Gynecology & Internal Medicine pregnancy thyroid support",
    ],
  },
  {
    icon: ShieldCheck,
    name: "Dyslipidemia (Cholesterol & Lipid Disorders)",
    subtitle: "LDL, Triglyceride & Preventive Heart-Health Care",
    summary:
      "Evidence-based cholesterol and triglyceride management designed to protect long-term arterial and heart health—especially vital for patients with diabetes, hypertension, or family cardiac history.",
    highlights: [
      "Complete Lipid Profile & liver-safety blood panels on-site",
      "Personalized lifestyle, diet & lipid-lowering therapy",
      "Integrated Cardiologist & Internal Medicine preventive reviews",
    ],
  },
];

const METABOLIC_FAQS = [
  {
    question: "Why does BBT Healthcare focus deeply on Metabolic Disorders?",
    answer:
      "Diabetes Mellitus, Hypertension, Thyroid Disorders, and Dyslipidemia are closely interconnected chronic conditions that require regular specialist review, timely blood investigations, ECG monitoring, and consistent medication access. Having all of these under one roof near Electronic City and Hebbagodi makes long-term control simpler and far more affordable.",
  },
  {
    question: "Can fasting blood tests for Diabetes, Thyroid, and Lipid Profile be done on-site?",
    answer:
      "Yes. BBT Healthcare features an in-house Blood Investigation Facility and resting 12-lead ECG, so fasting glucose, HbA1c, Thyroid (TSH/T3/T4), and Lipid Profile panels can be collected right here before or alongside your specialist consultation.",
  },
  {
    question: "Can I get my monthly Diabetes, BP, or Thyroid medicines delivered home?",
    answer:
      "Yes. BBT Pharma (located at the same premises) provides genuine chronic-care refills with Free Medicine Delivery across Neo Town, Thirupalya Road, Electronic City Phase 1, and Hebbagodi.",
  },
];

export const metadata = buildPageMetadata({
  title:
    "Metabolic Disorders Clinic in Hebbagodi, Electronic City | Diabetes, Hypertension, Thyroid & Dyslipidemia",
  description:
    "BBT Healthcare Hebbagodi's flagship Metabolic Disorders Clinic specializing in Diabetes Mellitus, Hypertension, Thyroid Disorders, and Dyslipidemia — corporate hospital expertise near you and your society at affordable prices.",
  path: "/metabolic-disorders",
  keywords: [
    "diabetes doctor in Hebbagodi Electronic City",
    "metabolic disorder clinic Electronic City Bengaluru",
    "hypertension specialist Hebbagodi",
    "thyroid doctor Neotown Electronic City",
    "dyslipidemia cholesterol clinic Bengaluru 560100",
    "BBT Healthcare metabolic clinic",
  ],
});

export default async function MetabolicDisordersPage() {
  const settings = await getSiteSettings();
  const phoneHref = formatPhoneHref(settings.phone);
  const waHref = formatWhatsAppHref(
    settings.whatsapp_number,
    "Hello BBT Healthcare, I would like to enquire about the Metabolic Disorders Clinic (Diabetes / Hypertension / Thyroid / Dyslipidemia)."
  );

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          title:
            "Metabolic Disorders Clinic — Diabetes, Hypertension, Thyroid & Dyslipidemia | BBT Healthcare, Hebbagodi",
          description:
            "Specialized management of Diabetes Mellitus, Hypertension, Thyroid Disorders, and Dyslipidemia at BBT Healthcare, Hebbagodi, Bengaluru.",
          path: "/metabolic-disorders",
        })}
      />
      <JsonLd data={buildFaqJsonLd(METABOLIC_FAQS)} />

      {/* Hero */}
      <section className="border-b border-slate-200/80 bg-brand-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Metabolic Disorders Clinic", path: "/metabolic-disorders" },
            ]}
          />

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00AFEF]/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#9EE7FF] ring-1 ring-[#00AFEF]/40">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Core Clinical Focus at BBT Healthcare
            </span>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Specialized Metabolic Disorders Clinic in Hebbagodi &amp; Electronic
              City
            </h1>

            <p className="mt-4 text-base leading-relaxed text-brand-100/90 sm:text-lg">
              Focused, structured care for{" "}
              <strong>Diabetes Mellitus</strong>,{" "}
              <strong>Hypertension</strong>, <strong>Thyroid Disorders</strong>,
              and <strong>Dyslipidemia</strong> — backed by in-house blood
              investigations, 12-lead ECG, Day Care monitoring, and BBT Pharma
              free medicine delivery.
            </p>

            {/* Corporate expertise positioning banner */}
            <div className="mt-6 rounded-2xl border border-[#00AFEF]/35 bg-white/10 p-4 backdrop-blur-xs">
              <p className="text-sm font-semibold text-white sm:text-base">
                Get corporate hospital expertise from specialists experienced at{" "}
                <span className="text-[#7DE0FF]">
                  KIMS, Manipal, Narayana &amp; Kauvery Hospitals
                </span>{" "}
                — right near you and your society at affordable prices.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/appointments?department=internal-medicine"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-950 transition hover:bg-brand-50"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Book Metabolic Consultation
              </Link>
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
              )}
              {phoneHref && (
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 font-mono text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {settings.phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Metabolic Pillars */}
      <section className="bg-surface-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {METABOLIC_CONDITIONS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.name}
                  className="clinical-card flex flex-col justify-between rounded-3xl p-7"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-900 text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-700">
                      {item.subtitle}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-ink-950">
                      {item.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                      {item.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-ink-700">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      href="/appointments?department=internal-medicine"
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-50 px-4 py-2.5 text-xs font-semibold text-brand-900 transition hover:bg-brand-100"
                    >
                      Schedule {item.name} Review →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-slate-100 bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="mb-5 text-center font-display text-2xl font-bold text-ink-950 sm:text-3xl">
            Metabolic Clinic FAQs
          </h2>
          <FaqAccordion items={METABOLIC_FAQS} />
        </div>
      </section>
    </>
  );
}
