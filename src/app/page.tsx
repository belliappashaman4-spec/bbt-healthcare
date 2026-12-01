import {
  Activity,
  ArrowRight,
  Baby,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Droplets,
  ExternalLink,
  HeartHandshake,
  HeartPulse,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  UserRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BbtPharmaLogo } from "@/components/BbtPharmaLogo";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ClinicalIcon } from "@/components/IconMap";
import { JsonLd } from "@/components/JsonLd";
import {
  getDepartments,
  getDoctors,
  getSiteSettings,
  getVerifiedReviews,
} from "@/lib/data";
import {
  formatPhoneHref,
  formatWhatsAppHref,
  GENERAL_FAQS,
  VERIFIED_FACILITIES,
} from "@/lib/hospital-config";
import { buildFaqJsonLd, buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title:
    "BBT Healthcare, Electronic City | Cardiac, Pediatric, Gynaecology & Multispeciality Hospital in Bengaluru",
  description:
    "Trusted multispeciality OPD & Day Care hospital in Electronic City, Bengaluru. Consult senior Cardiologists, Pediatricians, Gynaecologists & Metabolic Specialists (Diabetes, Hypertension, Thyroid) with in-house 12-Lead ECG, Blood Lab, Trauma Care, Minor OT & Free-Delivery Pharmacy.",
  path: "/",
  keywords: [
    "BBT Healthcare Electronic City",
    "multispeciality hospital in Electronic City",
    "cardiologist in Electronic City Bengaluru",
    "pediatrician in Electronic City",
    "gynecologist in Electronic City",
    "diabetes and thyroid clinic Electronic City",
    "day care hospital Electronic City Phase 1",
    "hospital near Neotown Electronic City",
    "general physician Electronic City Bengaluru",
  ],
});

export default async function HomePage() {
  const [settings, departments, doctors, reviews] = await Promise.all([
    getSiteSettings(),
    getDepartments(),
    getDoctors(),
    getVerifiedReviews(),
  ]);

  const phoneHref = formatPhoneHref(settings.phone);
  const emergencyHref = formatPhoneHref(
    settings.emergency_phone || settings.phone
  );
  const whatsappHref = formatWhatsAppHref(
    settings.whatsapp_number,
    `Hello ${settings.hospital_name} (${settings.locality}), I would like to book an appointment or enquire about services.`
  );

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          title: `${settings.hospital_name}, ${settings.locality} — Multispeciality Healthcare`,
          description: settings.tagline,
          path: "/",
        })}
      />
      <JsonLd data={buildFaqJsonLd(GENERAL_FAQS)} />

      {/* ================================================================= */}
      {/* 1. HERO SECTION — Architectural, Calm, High-Trust Healthcare      */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden bg-surface-ivory">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-20">
          {/* Left Content Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-900/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-900 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-brand-600" />
              Care. Compassion. Commitment. · Electronic City, Bengaluru
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink-950 sm:text-5xl lg:text-[52px]">
              Multispeciality Clinical &amp; Day Care Excellence in{" "}
              <span className="text-brand-900">Electronic City</span>
            </h1>

            <div className="mt-5 max-w-xl rounded-2xl border border-brand-600/30 border-l-4 border-l-brand-900 bg-brand-50/90 px-4 py-3.5 shadow-2xs">
              <p className="text-base font-bold leading-relaxed text-ink-950 sm:text-[17px]">
                {settings.hospital_name} delivers trusted{" "}
                <strong className="font-extrabold text-brand-900">
                  Cardiac Care, Pediatrics, Gynaecology &amp; Obstetrics
                </strong>{" "}
                alongside our flagship{" "}
                <strong className="font-extrabold text-brand-900">
                  Metabolic Disorders Clinic (Diabetes, Hypertension, Thyroid
                  &amp; Dyslipidemia)
                </strong>{" "}
                — with 10 specialist departments, Premium OPD,
                Tertiary-Monitored Day Care, Minor OT, in-house Blood Lab,
                12-Lead ECG, and Pharmacy.
              </p>
            </div>

            {/* Corporate Expertise Positioning Banner */}
            <div className="mt-5 max-w-xl rounded-2xl border border-brand-900/15 bg-white p-4 shadow-2xs">
              <p className="text-xs font-semibold leading-relaxed text-ink-900 sm:text-sm">
                <span className="text-brand-900">
                  Corporate Hospital Expertise Near Your Society:
                </span>{" "}
                Access specialists with experience from{" "}
                <strong className="text-brand-900">
                  KIMS, Manipal, Narayana &amp; Kauvery Hospitals
                </strong>{" "}
                — right near you at affordable prices.
              </p>
            </div>

            {/* Primary Conversion CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/appointments"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 sm:text-base"
              >
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                Book OPD Appointment
              </Link>

              {emergencyHref ? (
                <a
                  href={emergencyHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-urgent-600/30 bg-urgent-50 px-5 py-3.5 text-sm font-semibold text-urgent-700 transition hover:bg-red-100 sm:text-base"
                >
                  <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                  Trauma Care: {settings.emergency_phone || settings.phone}
                </a>
              ) : (
                <Link
                  href="/contact#trauma-triage"
                  className="inline-flex items-center gap-2 rounded-xl border border-urgent-600/30 bg-urgent-50 px-5 py-3.5 text-sm font-semibold text-urgent-700 transition hover:bg-red-100 sm:text-base"
                >
                  <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                  Trauma &amp; Urgent Care
                </Link>
              )}
            </div>

            {/* Emergency clarity note */}
            <p className="mt-4 text-xs leading-relaxed text-ink-500">
              Online booking is for routine OPD &amp; planned day-care visits.
              For life-threatening medical emergencies, dial{" "}
              <strong className="text-ink-800">108</strong> immediately.
            </p>

            {/* Verified Capability Strip */}
            <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-7 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-ink-500">
                  Clinical Specialities
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold text-brand-900">
                  {departments.length}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-ink-500">
                  Diagnostics &amp; Day Care
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold text-brand-900">
                  In-House
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-xs font-medium text-ink-500">
                  Surgical Pathways
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold text-brand-900">
                  Minor OT &amp; Robotic
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Authentic Hospital Reception Photograph */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-brand-950/10">
              <div className="relative aspect-[4/4.8] max-h-[580px] w-full bg-surface-mist">
                <Image
                  src="/images/bbt-reception.jpg"
                  alt="BBT Healthcare reception lounge at Thirupalya Main Rd, Neotown, Electronic City, Hebbagodi, Bengaluru"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-[center_58%]"
                />
              </div>

              {/* Clean bottom clinical info strip */}
              <div className="grid grid-cols-1 divide-y divide-slate-100 bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="flex items-start gap-3 p-4">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-ink-900">
                      OPD Consultation Hours
                    </p>
                    <p className="mt-0.5 text-xs text-ink-600">
                      {settings.opd_hours}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-ink-900">
                      Electronic City Corridor
                    </p>
                    <p className="mt-0.5 text-xs text-ink-600">
                      Serving Electronic City Phase 1 &amp; 2, Neotown &amp;
                      Bommasandra
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 1B. MAIN CLINICAL FOCUS — METABOLIC DISORDERS CLINIC              */}
      {/* ================================================================= */}
      <section className="border-t border-brand-900/10 bg-brand-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00AFEF]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#9EE7FF] ring-1 ring-[#00AFEF]/40">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Core Clinical Focus
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
                Dedicated Metabolic Disorders Clinic
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-100/85 sm:text-base">
                Get corporate hospital expertise from specialists experienced at{" "}
                <strong className="text-[#7DE0FF]">
                  KIMS, Manipal, Narayana &amp; Kauvery Hospitals
                </strong>{" "}
                — right near you and your society in Electronic City, Bengaluru
                at affordable prices.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/metabolic-disorders"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-950 transition hover:bg-brand-50"
              >
                Explore Metabolic Clinic
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Enquire Now
              </Link>
            </div>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Droplets,
                title: "Diabetes Mellitus",
                desc: "HbA1c & blood sugar monitoring, medication & insulin titration, and long-term complication prevention.",
              },
              {
                icon: HeartPulse,
                title: "Hypertension",
                desc: "Structured high blood pressure control backed by on-site 12-lead ECG, Cardiology review, and Day Care monitoring.",
              },
              {
                icon: Activity,
                title: "Thyroid Disorders",
                desc: "Accurate TSH, T3 & T4 blood investigations with steady hormone balancing for hypo- and hyperthyroidism.",
              },
              {
                icon: ShieldCheck,
                title: "Dyslipidemia",
                desc: "Complete lipid profile evaluation, cholesterol & triglyceride management, and preventive cardiovascular care.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-white/8 p-6 backdrop-blur-xs transition hover:border-[#00AFEF]/60 hover:bg-white/12"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00AFEF]/20 text-[#7DE0FF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-brand-100/80 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 1C. KEY FAMILY & HEART CARE HIGHLIGHTS — CARDIAC, PEDS & GYNAC    */}
      {/* ================================================================= */}
      <section className="border-t border-slate-100 bg-surface-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
              Trusted Family &amp; Specialist Care in Electronic City
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
              Dedicated Cardiac Care, Pediatrician &amp; Gynaecology Services
              Right Near Your Home
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-600">
              Skip long hospital traffic across Bengaluru. Experience senior
              specialists, on-site diagnostics, and warm, unhurried care for
              every generation in Electronic City.
            </p>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: HeartPulse,
                eyebrow: "Heart & Preventive Cardiology",
                title: "Cardiac Care & On-Site 12-Lead ECG",
                copy: "Protect every heartbeat close to home. Consult experienced cardiologists in Electronic City for blood pressure, chest discomfort evaluation, cholesterol & lipid control, resting 12-lead ECG, and tertiary-monitored day care.",
                highlights: [
                  "Same-visit 12-Lead ECG & Cardiac Blood Panels",
                  "Hypertension, Cholesterol & Preventive Risk Care",
                ],
                href: "/specialities/cardiology",
                bookHref: "/appointments?department=cardiology",
                cta: "Book Cardiac Consultation",
              },
              {
                icon: Baby,
                eyebrow: "Newborn, Child & Adolescent Care",
                title: "Pediatrician & Child Specialist",
                copy: "Gentle, reassuring pediatric care right near your apartment society in Electronic City. From childhood fevers, allergies, and growth tracking to oxygen-driven nebulization — calm child-friendly consultations without crowded waiting rooms.",
                highlights: [
                  "Infant, Toddler & Adolescent OPD Consultations",
                  "On-Site Pediatric Nebulization & Blood Lab",
                ],
                href: "/specialities/pediatrics",
                bookHref: "/appointments?department=pediatrics",
                cta: "Book Pediatrician Slot",
              },
              {
                icon: HeartHandshake,
                eyebrow: "Women's Health & Maternity Guidance",
                title: "Gynaecology & Obstetrics Clinic",
                copy: "Private, respectful women's healthcare across every stage of life in Electronic City. Dedicated antenatal & postnatal checkups, PCOS and thyroid-hormone support, menstrual care, and preventive screening in calm Premium OPD suites.",
                highlights: [
                  "Confidential Antenatal, PCOS & Preventive Care",
                  "In-House Hormonal Blood Panels & Pharmacy",
                ],
                href: "/specialities/gynecology-obstetrics",
                bookHref: "/appointments?department=gynecology-obstetrics",
                cta: "Book Gynaecologist Slot",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="clinical-card flex flex-col justify-between rounded-3xl p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-900 text-white shadow-xs">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-700">
                        {item.eyebrow}
                      </p>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-ink-950">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                      {item.copy}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-xs font-medium text-ink-800"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600"
                            aria-hidden="true"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
                    <Link
                      href={item.bookHref}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-800"
                    >
                      <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.cta}
                    </Link>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-brand-900 transition hover:border-brand-700 hover:bg-brand-50"
                    >
                      Details
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. ABOUT BBT HEALTHCARE                                           */}
      {/* ================================================================= */}
      <section className="border-t border-slate-100 bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md overflow-hidden rounded-3xl border border-slate-200/80 bg-surface-mist shadow-md">
              <div className="relative aspect-[4/4.8] max-h-[540px] w-full">
                <Image
                  src="/images/bbt-observation-ward.jpg"
                  alt="Observation and Day Care Ward with multi-parameter patient monitoring at BBT Healthcare, Electronic City"
                  fill
                  sizes="(max-width: 1024px) 100vw, 448px"
                  className="object-cover object-[center_62%]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
              About BBT Healthcare, Electronic City
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
              Hospital-grade clinical precision with the calm of a modern
              outpatient centre
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-600">
              Designed for families and working professionals across Electronic
              City Phase 1 &amp; 2, Neotown, and Bommasandra,{" "}
              {settings.hospital_name} bridges the gap between neighborhood
              clinics and crowded tertiary hospitals. Patients consult senior
              medical and surgical specialists in private OPD suites backed
              immediately by in-house blood investigations, resting ECG, sterile
              Minor OT procedures, nursing services, and a Premium Day Care
              facility with tertiary care monitoring.
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "10 specialist medical & surgical departments",
                "Tertiary-grade vital monitoring in Day Care",
                "Sterile Minor OT & acute Trauma Care triage",
                "On-site Blood Lab, 12-Lead ECG & Pharmacy",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-ink-800"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-600"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-900/20 bg-brand-50 px-5 py-2.5 text-sm font-semibold text-brand-900 transition hover:bg-brand-100"
              >
                Read About Our Care Model
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/patient-information"
                className="text-sm font-semibold text-ink-700 transition hover:text-brand-900"
              >
                Patient Visit Guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. FEATURED SPECIALITIES (ALL 10 VERIFIED DEPARTMENTS)            */}
      {/* ================================================================= */}
      <section className="border-t border-slate-100 bg-surface-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
                Verified Clinical &amp; Surgical Departments
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
                Comprehensive Specialities Under One Roof
              </h2>
              <p className="mt-3 text-base text-ink-600">
                Explore each department to view treatments, diagnostic support,
                common conditions treated, and direct appointment booking.
              </p>
            </div>
            <Link
              href="/specialities"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand-900 transition hover:border-brand-700 md:self-auto"
            >
              All Specialities Directory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {departments.map((dept) => (
              <Link
                key={dept.slug}
                href={`/specialities/${dept.slug}`}
                className="clinical-card group flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-900 transition group-hover:bg-brand-900 group-hover:text-white">
                    <ClinicalIcon name={dept.icon_name} className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-brand-700">
                    {dept.category}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold leading-snug text-ink-950 group-hover:text-brand-900">
                    {dept.short_name}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink-600">
                    {dept.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-800 group-hover:gap-2 transition-all">
                  Department details
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. ADVANCED FACILITIES, DAY CARE & CLINICAL PROCEDURES            */}
      {/* ================================================================= */}
      <section className="border-t border-slate-100 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
                Clinical Infrastructure &amp; Support
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
                Advanced Day Care, Minor OT, Trauma &amp; Diagnostics
              </h2>
              <p className="mt-3 text-base text-ink-600">
                Every verified clinical facility at BBT Healthcare Electronic
                City is integrated so consultations, blood tests, ECG,
                respiratory support, and day-care monitoring happen seamlessly.
              </p>
            </div>
            <Link
              href="/facilities"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-brand-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800 md:self-auto"
            >
              Explore All 13 Facilities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Visual Showcase Trio */}
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                image: "/images/bbt-observation-ward.jpg",
                badge: "Day Care & Monitoring",
                title: "Premium Day Care & Tertiary Care Monitoring",
                desc: "Continuous multi-parameter bedside monitoring (ECG, SpO2, BP) with calm recovery bays for safe same-day medical and post-procedure care.",
              },
              {
                image: "/images/surgical-robotic-suite.jpg",
                badge: "Surgical & Acute Care",
                title: "Trauma Care, Minor OT & Robotic Consultation",
                desc: "Sterile Minor OT for outpatient surgical cases and trauma wound care, paired with laparoscopic, plastic, and robotic transplant specialists.",
              },
              {
                image: "/images/diagnostics-lab-ecg.jpg",
                badge: "In-House Diagnostics",
                title: "Blood Investigation Facility, ECG & Pharmacy",
                desc: "Prompt laboratory blood panels, resting 12-lead ECG, skilled clinical nursing, and immediate prescription dispensing under one roof.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="clinical-card overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[16/10] w-full bg-surface-mist">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-800">
                    {card.badge}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink-950">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Complete All-13 Verified Clinical Facilities & Procedures Strip */}
          <div className="mt-10 rounded-3xl border border-slate-200 bg-surface-ivory p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-lg font-bold text-ink-950">
                  All {VERIFIED_FACILITIES.length} On-Site Facilities &amp;
                  Clinical Procedures
                </h3>
                <p className="mt-0.5 text-xs text-ink-500">
                  Supervised by trained physicians, surgeons, and clinical
                  nursing staff
                </p>
              </div>
              <Link
                href="/facilities"
                className="text-xs font-semibold text-brand-900 hover:underline"
              >
                Detailed facility guide →
              </Link>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_FACILITIES.map((item) => (
                <Link
                  key={item.id}
                  href={`/appointments?department=${item.id}`}
                  className="group flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4 transition hover:border-brand-600/60 hover:shadow-xs"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-900 transition group-hover:bg-brand-900 group-hover:text-white">
                    <ClinicalIcon name={item.icon_name} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-ink-950 group-hover:text-brand-900">
                        {item.name}
                      </p>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-700 opacity-0 transition group-hover:opacity-100" />
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs text-ink-600">
                      {item.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. OUR DOCTORS (VERIFIED PROFILES ONLY — ZERO FABRICATION)        */}
      {/* ================================================================= */}
      <section className="border-t border-slate-100 bg-surface-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
                Medical &amp; Surgical Specialists
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
                Our Specialist Consultants
              </h2>
              <p className="mt-3 text-base text-ink-600">
                Consult qualified medical and surgical specialists across all 10
                verified departments at BBT Healthcare, Electronic City.
              </p>
            </div>
            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand-900 transition hover:border-brand-700 md:self-auto"
            >
              View Doctors Directory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {doctors.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {doctors.slice(0, 6).map((doc) => {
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
                          <h3 className="mt-0.5 font-display text-lg font-bold text-ink-950">
                            <Link
                              href={`/doctors/${doc.slug}`}
                              className="hover:text-brand-900"
                            >
                              {doc.full_name}
                            </Link>
                          </h3>
                          <p className="text-xs font-medium text-ink-600">
                            {doc.qualifications}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 text-xs text-ink-600">
                        <strong className="text-ink-800">Timings:</strong>{" "}
                        {doc.consultation_timings}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                      <Link
                        href={`/appointments?department=${doc.department_slug}&doctor=${doc.id}`}
                        className="flex-1 rounded-xl bg-brand-900 py-2 text-center text-xs font-semibold text-white transition hover:bg-brand-800"
                      >
                        Book Consultation
                      </Link>
                      <Link
                        href={`/doctors/${doc.slug}`}
                        className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-ink-700 hover:bg-slate-50"
                      >
                        Profile
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-7 sm:p-9">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-900">
                    <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                    Verified Specialist Consultations by Appointment
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink-950">
                    Book directly by speciality — individual doctor profiles are
                    published only after credential verification
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    To uphold strict healthcare transparency, we never list
                    unverified physician names or qualifications. Select your
                    required speciality below to reserve a slot with an active
                    BBT Healthcare consultant, or call reception for current
                    visiting specialist rosters.
                  </p>
                </div>
                <Link
                  href="/appointments"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  Book Specialist Slot
                </Link>
              </div>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                {departments.map((dept) => (
                  <Link
                    key={dept.slug}
                    href={`/appointments?department=${dept.slug}`}
                    className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-surface-ivory px-3.5 py-2.5 text-xs font-semibold text-ink-800 transition hover:border-brand-700 hover:bg-brand-50 hover:text-brand-900"
                  >
                    <span className="truncate">{dept.short_name}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-700" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. WHY CHOOSE US & PATIENT CARE JOURNEY                           */}
      {/* ================================================================= */}
      <section className="border-t border-slate-100 bg-brand-950 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">
              Why Patients Choose BBT Healthcare
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Coordinated care designed around patient dignity, speed, and
              clinical safety
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Premium OPD Experience",
                desc: "Structured appointment slots, private consultation rooms, and attentive front-desk coordination that respects your time.",
              },
              {
                step: "02",
                title: "Tertiary Monitoring in Day Care",
                desc: "Multi-parameter vital tracking, oxygen therapy, and nursing vigilance during same-day treatments and post-procedure recovery.",
              },
              {
                step: "03",
                title: "Complete Diagnostics & Pharmacy",
                desc: "In-house blood investigations, 12-lead ECG, and prescription pharmacy remove extra travel after your doctor visit.",
              },
              {
                step: "04",
                title: "Advanced Surgical Access",
                desc: "From Minor OT cases and Trauma Care to Laparoscopic, Robotic, Plastic, ENT, and Robotic Kidney Transplant consultations.",
              },
            ].map((pillar) => (
              <div
                key={pillar.step}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs"
              >
                <span className="font-mono text-xs font-semibold text-accent-500">
                  {pillar.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-100/75">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. VERIFIED PATIENT REVIEWS & GOOGLE BUSINESS PROFILE             */}
      {/* ================================================================= */}
      <section className="border-t border-slate-100 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
                Patient Trust &amp; Transparency
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
                Verified Patient Reviews
              </h2>
              <p className="mt-3 text-base text-ink-600">
                We publish only authentic, verified patient feedback. Read
                unfiltered Google reviews directly on our official Google
                Business Profile.
              </p>
            </div>
            {settings.google_profile_url && (
              <a
                href={settings.google_profile_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-surface-ivory px-4 py-2.5 text-sm font-semibold text-brand-900 transition hover:border-brand-700 md:self-auto"
              >
                Open Google Business Profile
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          {reviews.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {reviews.slice(0, 6).map((review) => (
                <figure
                  key={review.id}
                  className="clinical-card flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-amber-500"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="mt-4 text-sm leading-relaxed text-ink-700">
                      &ldquo;{review.review_text}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                    <span className="font-semibold text-ink-950">
                      {review.author_name}
                    </span>
                    <span className="text-ink-500">{review.source}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-slate-200 bg-surface-ivory p-7 sm:p-9">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-900 text-white">
                    <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink-950">
                      Authentic Google Reviews — Zero Fabricated Testimonials
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm text-ink-600">
                      Visit our verified Google Business Profile for BBT
                      Healthcare, Electronic City to read recent patient
                      experiences or share your own feedback after your visit.
                    </p>
                  </div>
                </div>
                {settings.google_profile_url && (
                  <a
                    href={settings.google_profile_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
                  >
                    Read Reviews on Google
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. LOCATION & GOOGLE MAPS INTEGRATION                             */}
      {/* ================================================================= */}
      <section className="border-t border-slate-100 bg-surface-ivory py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
                Visit BBT Healthcare
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink-950 sm:text-3xl">
                Conveniently Located in Electronic City, Bengaluru
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                Easily accessible along Hosur Road for residents and tech-park
                commuters from Electronic City Phase 1 &amp; 2, Neotown,
                Thirupalya, Bommasandra, and Chandapura.
              </p>

              <div className="mt-6 space-y-4 text-sm text-ink-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                  <div>
                    <p className="font-semibold text-ink-950">Address</p>
                    <p className="text-ink-600">{settings.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                  <div>
                    <p className="font-semibold text-ink-950">OPD Hours</p>
                    <p className="text-ink-600">{settings.opd_hours}</p>
                  </div>
                </div>

                {phoneHref && (
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                    <div>
                      <p className="font-semibold text-ink-950">
                        Phone Helpline
                      </p>
                      <a
                        href={phoneHref}
                        className="block font-mono font-semibold text-brand-900 hover:underline"
                      >
                        {settings.phone}
                      </a>
                      {emergencyHref &&
                        settings.emergency_phone &&
                        settings.emergency_phone !== settings.phone && (
                          <a
                            href={emergencyHref}
                            className="mt-0.5 block font-mono text-xs font-medium text-ink-700 hover:text-brand-900 hover:underline"
                          >
                            Alternate: {settings.emergency_phone}
                          </a>
                        )}
                    </div>
                  </div>
                )}

                {settings.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                    <div>
                      <p className="font-semibold text-ink-950">Email</p>
                      <a
                        href={`mailto:${settings.email}`}
                        className="text-brand-900 hover:underline"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={settings.google_maps_directions_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Desk
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-ink-800 hover:bg-slate-50"
                >
                  Contact Page
                </Link>
              )}
            </div>
          </div>

          <div className="min-h-[360px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs lg:col-span-7">
            <iframe
              title="BBT Healthcare Hebbagodi Bengaluru Google Map"
              src={settings.google_maps_embed_url}
              className="h-full min-h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 9. FREQUENTLY ASKED QUESTIONS                                     */}
      {/* ================================================================= */}
      <section className="border-t border-slate-100 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">
              Patient Help Desk
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base text-ink-600">
              Clear answers about appointments, specialities, day-care
              monitoring, diagnostics, and visiting BBT Healthcare in Electronic
              City.
            </p>
          </div>

          <div className="mt-10">
            <FaqAccordion items={GENERAL_FAQS} />
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-900 hover:underline"
            >
              View complete patient FAQ archive
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 10. BBT PHARMA — CHEMIST, COSMETICS, DRUGS & FREE DELIVERY        */}
      {/* ================================================================= */}
      <section className="border-t border-slate-200/80 bg-surface-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-brand-900/15 bg-white shadow-sm">
            <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <BbtPharmaLogo variant="light-bg" />

                <h2 className="mt-5 font-display text-2xl font-extrabold text-ink-950 sm:text-3xl">
                  Free Medicine Delivery Across Neo Town &amp; Electronic City
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-600 sm:text-base">
                  Located right alongside BBT Healthcare (Opp. GM Infinity, Near
                  Kritan Asta Apartment, Thirupalya Road, Neo Town, Electronic
                  City Phase 1, Bengaluru - 560 100). Order prescription drugs,
                  chronic-care refills, surgical consumables, and trusted
                  cosmetics with complimentary doorstep delivery.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/bbt-pharma"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
                  >
                    Visit BBT Pharma Page
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="https://wa.me/917795864229?text=Hello%20BBT%20Pharma%2C%20I%20would%20like%20to%20order%20medicines%20with%20Free%20Medicine%20Delivery."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Order on WhatsApp
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-surface-ivory p-6 lg:col-span-5">
                <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#15803D] ring-1 ring-emerald-600/20">
                  Free Medicine Delivery
                </span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Pharmacy Contact
                </p>
                <p className="mt-1 font-display text-lg font-bold text-ink-950">
                  Mahipal Bishnoi
                </p>

                <div className="mt-4 space-y-2 font-mono text-sm font-semibold text-brand-900">
                  <a
                    href="tel:+917795864229"
                    className="flex items-center gap-2 hover:underline"
                  >
                    <Phone className="h-4 w-4 text-brand-700" />
                    +91 77958 64229
                  </a>
                  <a
                    href="tel:+919972817529"
                    className="flex items-center gap-2 hover:underline"
                  >
                    <Phone className="h-4 w-4 text-brand-700" />
                    +91 99728 17529
                  </a>
                </div>

                <p className="mt-4 border-t border-slate-200 pt-4 text-xs leading-relaxed text-ink-600">
                  Opp. GM Infinity, Near Kritan Asta Apartment, Thirupalya Road,
                  Neo Town, Electronic City Phase 1, Bengaluru - 560 100
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
