import {
  Bike,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Pill,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BbtPharmaLogo } from "@/components/BbtPharmaLogo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/hospital-config";
import { buildFaqJsonLd, buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

const PHARMA_CONFIG = {
  name: "BBT Pharma",
  contactPerson: "Mahipal Bishnoi",
  primaryPhone: "+91 77958 64229",
  primaryTel: "tel:+917795864229",
  alternatePhone: "+91 99728 17529",
  alternateTel: "tel:+919972817529",
  whatsappHref:
    "https://wa.me/917795864229?text=" +
    encodeURIComponent(
      "Hello BBT Pharma (Neo Town, Electronic City Phase 1), I would like to order medicines / enquire about Free Medicine Delivery."
    ),
  address:
    "Opp. GM Infinity, Near Kritan Asta Apartment, Thirupalya Road, Neo Town, Electronic City Phase 1, Bengaluru - 560 100",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Opp+GM+Infinity+Thirupalya+Road+Neo+Town+Electronic+City+Phase+1+Bengaluru+560100&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=BBT+Pharma+Opp+GM+Infinity+Thirupalya+Road+Neo+Town+Electronic+City+Phase+1+Bengaluru+560100",
};

const PHARMA_FAQS = [
  {
    question: "Does BBT Pharma offer Free Medicine Delivery in Electronic City & Hebbagodi?",
    answer:
      "Yes. BBT Pharma provides Free Medicine Delivery across Neo Town, Thirupalya Road, Electronic City Phase 1, Hebbagodi, and nearby residential communities. Call +91 77958 64229 or +91 99728 17529 or message us on WhatsApp with your doctor's prescription.",
  },
  {
    question: "What products are available at BBT Pharma?",
    answer:
      "BBT Pharma stocks genuine prescription drugs, chronic-care and pediatric medicines, post-surgical dressings and medical consumables, wellness supplements, and trusted dermatological and personal care cosmetics.",
  },
  {
    question: "Can I collect medicines right after my OPD visit at BBT Healthcare?",
    answer:
      "Yes. BBT Pharma is located at the same address (Opp. GM Infinity, Near Kritan Asta Apartment, Thirupalya Road, Neo Town, Electronic City Phase 1, Bengaluru - 560100), so OPD and Day Care patients can collect prescribed medicines immediately without travelling elsewhere.",
  },
  {
    question: "Is a valid doctor's prescription required for scheduled drugs?",
    answer:
      "Yes. In compliance with Indian pharmacy regulations, scheduled prescription medications are dispensed strictly against a valid registered medical practitioner's prescription.",
  },
];

export const metadata = buildPageMetadata({
  title:
    "BBT Pharma — Chemist, Cosmetics & Drugs | Free Medicine Delivery in Electronic City & Hebbagodi",
  description:
    "BBT Pharma at Opp. GM Infinity, Thirupalya Road, Neo Town, Electronic City Phase 1, Bengaluru 560100. Quality Medicines, Trusted Care — Chemist, Cosmetics & Drugs with Free Medicine Delivery. Call +91 77958 64229 or +91 99728 17529.",
  path: "/bbt-pharma",
  keywords: [
    "BBT Pharma Electronic City",
    "BBT Pharma Hebbagodi",
    "pharmacy near GM Infinity Neo Town",
    "free medicine delivery Electronic City Phase 1",
    "chemist Thirupalya Road Bengaluru 560100",
    "medical store near Kritan Asta Apartment",
  ],
});

export default function BbtPharmaPage() {
  const pharmacyJsonLd = {
    "@context": "https://schema.org",
    "@type": "Pharmacy",
    name: PHARMA_CONFIG.name,
    slogan: "Quality Medicines, Trusted Care",
    description:
      "Chemist, Cosmetics & Drugs offering Free Medicine Delivery at Thirupalya Road, Neo Town, Electronic City Phase 1, Bengaluru.",
    url: `${SITE_URL}/bbt-pharma`,
    telephone: PHARMA_CONFIG.primaryPhone,
    contactPoint: [
      {
        "@type": "ContactPoint",
        name: PHARMA_CONFIG.contactPerson,
        telephone: PHARMA_CONFIG.primaryPhone,
        contactType: "pharmacy orders",
        areaServed: "IN",
      },
      {
        "@type": "ContactPoint",
        telephone: PHARMA_CONFIG.alternatePhone,
        contactType: "customer support",
        areaServed: "IN",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Opp. GM Infinity, Near Kritan Asta Apartment, Thirupalya Road, Neo Town, Electronic City Phase 1",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560100",
      addressCountry: "IN",
    },
    hasMap: PHARMA_CONFIG.mapsDirectionsUrl,
  };

  return (
    <>
      <JsonLd data={pharmacyJsonLd} />
      <JsonLd
        data={buildWebPageJsonLd({
          title: "BBT Pharma — Chemist, Cosmetics & Drugs | Free Medicine Delivery",
          description:
            "Quality Medicines, Trusted Care at BBT Pharma, Neo Town, Electronic City Phase 1, Bengaluru.",
          path: "/bbt-pharma",
        })}
      />
      <JsonLd data={buildFaqJsonLd(PHARMA_FAQS)} />

      {/* ================================================================= */}
      {/* 1. BBT PHARMA HERO                                                */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-brand-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "BBT Pharma", path: "/bbt-pharma" },
            ]}
          />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div>
                <div className="inline-block rounded-3xl bg-white p-5 shadow-lg">
                  <BbtPharmaLogo variant="light-bg" />
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#189A4B] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs">
                <Bike className="h-4 w-4" aria-hidden="true" />
                Free Medicine Delivery Available
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                Quality Medicines, Trusted Care — Delivered Free to Your Doorstep
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-100/85 sm:text-lg">
                Your trusted neighborhood <strong>Chemist, Cosmetics &amp; Drugs</strong>{" "}
                dispensary integrated with BBT Healthcare at Thirupalya Road,
                Neo Town, Electronic City Phase 1. Order prescribed medications
                directly on WhatsApp or by phone for prompt free home delivery.
              </p>

              {/* Direct Order & Call CTAs */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={PHARMA_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Order on WhatsApp
                </a>
                <a
                  href={PHARMA_CONFIG.primaryTel}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-brand-950 transition hover:bg-brand-50"
                >
                  <Phone className="h-4 w-4 text-brand-900" aria-hidden="true" />
                  <span className="font-mono">{PHARMA_CONFIG.primaryPhone}</span>
                </a>
                <a
                  href={PHARMA_CONFIG.alternateTel}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <span className="font-mono">{PHARMA_CONFIG.alternatePhone}</span>
                </a>
              </div>
            </div>

            {/* Right Photo & Direct Contact Card */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md overflow-hidden rounded-3xl border border-white/15 bg-white text-ink-900 shadow-2xl">
                <div className="relative aspect-[4/4.4] max-h-[470px] w-full bg-surface-mist">
                  <Image
                    src="/images/bbt-pharma.jpg"
                    alt="BBT Pharma dispensary at Thirupalya Road, Neo Town, Electronic City Phase 1, Bengaluru"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 448px"
                    className="object-cover object-[center_65%]"
                  />
                </div>
                <div className="p-6 space-y-3.5">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-900">
                        <UserRound className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                          Pharmacy Desk Contact
                        </p>
                        <p className="font-display text-base font-bold text-ink-950">
                          {PHARMA_CONFIG.contactPerson}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#15803D] ring-1 ring-emerald-600/20">
                      Free Delivery
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-ink-700">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                      <span>{PHARMA_CONFIG.address}</span>
                    </p>
                    <p className="flex items-center gap-2 font-mono font-semibold text-brand-900">
                      <Phone className="h-4 w-4 shrink-0 text-brand-700" />
                      <a href={PHARMA_CONFIG.primaryTel} className="hover:underline">
                        {PHARMA_CONFIG.primaryPhone}
                      </a>
                      <span className="text-slate-300">|</span>
                      <a href={PHARMA_CONFIG.alternateTel} className="hover:underline">
                        {PHARMA_CONFIG.alternatePhone}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. CHEMIST | COSMETICS | DRUGS — THREE CORE PILLARS               */}
      {/* ================================================================= */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#15803D]">
              Chemist · Cosmetics · Drugs
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
              Complete Pharmacy &amp; Personal Care Under One Trusted Roof
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Pill,
                badge: "Prescription Drugs",
                title: "Genuine Medicines & Chronic Refills",
                desc: "Quality-verified prescription drugs for General Medicine, Pediatrics, Cardiology, Diabetes, Orthopedics, Gynecology, ENT, Urology, and post-surgical care.",
                points: [
                  "Temperature-controlled authentic stock",
                  "Clear dosage & interaction guidance",
                  "Seamless dispensing after BBT Healthcare OPD visits",
                ],
              },
              {
                icon: Sparkles,
                badge: "Cosmetics & Wellness",
                title: "Dermatological & Daily Care Cosmetics",
                desc: "Curated range of dermatologist-trusted skincare, haircare, baby care essentials, personal hygiene, and wellness nutrition products.",
                points: [
                  "Gentle pediatric & maternity essentials",
                  "Clinical skincare, sunscreens & cleansers",
                  "Vitamins, hydration & daily wellness care",
                ],
              },
              {
                icon: Bike,
                badge: "Doorstep Convenience",
                title: "Free Medicine Delivery",
                desc: "Quick, dependable free home delivery across Neo Town, GM Infinity, Kritan Asta Apartment, Thirupalya Road, Electronic City Phase 1, and Hebbagodi.",
                points: [
                  "Share prescription via WhatsApp (+91 77958 64229)",
                  "Ideal for senior citizens, families & post-op recovery",
                  "Fast doorstep fulfillment with zero delivery fee",
                ],
              },
            ].map((card) => (
              <article
                key={card.title}
                className="clinical-card flex flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#15803D]">
                    <card.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-700">
                    {card.badge}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-ink-950">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                    {card.desc}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-ink-700">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#189A4B]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. HOW FREE MEDICINE DELIVERY WORKS                               */}
      {/* ================================================================= */}
      <section className="border-t border-slate-100 bg-surface-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-3xl border border-brand-900/15 bg-brand-950 p-7 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                  3 Simple Steps
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                  Order Free Medicine Delivery in Minutes
                </h2>
              </div>
              <a
                href={PHARMA_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start rounded-xl bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#15803D] md:self-auto"
              >
                <MessageCircle className="h-4 w-4" />
                Send Prescription on WhatsApp
              </a>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Call or WhatsApp Your Prescription",
                  desc: "Message a clear photo of your doctor's prescription to +91 77958 64229 or call +91 99728 17529.",
                },
                {
                  step: "02",
                  title: "Pharmacist Verification & Packing",
                  desc: "Our chemist verifies dosage, stock availability, and bill details with you before dispatch.",
                },
                {
                  step: "03",
                  title: "Free Doorstep Delivery",
                  desc: "Delivered directly to your apartment or home around Neo Town, Thirupalya Road, Electronic City Phase 1 & Hebbagodi.",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <span className="font-mono text-xs font-bold text-[#00AFEF]">
                    STEP {s.step}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-100/80">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. LOCATION, DIRECT ENQUIRY FORM & FAQS                           */}
      {/* ================================================================= */}
      <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-surface-ivory p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-ink-950">
                Visit BBT Pharma
              </h2>
              <div className="mt-5 space-y-4 text-sm text-ink-700">
                <div className="flex items-start gap-3">
                  <UserRound className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                  <div>
                    <p className="font-semibold text-ink-950">Contact Person</p>
                    <p>{PHARMA_CONFIG.contactPerson}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                  <div>
                    <p className="font-semibold text-ink-950">Order Helplines</p>
                    <a
                      href={PHARMA_CONFIG.primaryTel}
                      className="block font-mono font-semibold text-brand-900 hover:underline"
                    >
                      {PHARMA_CONFIG.primaryPhone}
                    </a>
                    <a
                      href={PHARMA_CONFIG.alternateTel}
                      className="block font-mono font-semibold text-brand-900 hover:underline"
                    >
                      {PHARMA_CONFIG.alternatePhone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                  <div>
                    <p className="font-semibold text-ink-950">Store Address</p>
                    <p className="text-ink-600">{PHARMA_CONFIG.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                  <div>
                    <p className="font-semibold text-ink-950">
                      Connected with BBT Healthcare OPD
                    </p>
                    <p className="text-xs text-ink-600">
                      Need a doctor consultation first?{" "}
                      <Link
                        href="/appointments"
                        className="font-semibold text-brand-900 underline"
                      >
                        Book an OPD slot →
                      </Link>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={PHARMA_CONFIG.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-800"
                >
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </a>
                <a
                  href={PHARMA_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Order
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
              <iframe
                title="BBT Pharma Electronic City Phase 1 Google Map"
                src={PHARMA_CONFIG.mapsEmbedUrl}
                className="h-[260px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <ContactEnquiryForm source="bbt_pharma" />

            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-ink-600">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#189A4B]" />
              <p>
                <strong className="text-ink-900">Prescription Policy:</strong>{" "}
                Please do not upload sensitive personal health histories in the
                general web form. For prescription verification and Free
                Medicine Delivery, share your prescription directly via WhatsApp
                or present it in person at BBT Pharma.
              </p>
            </div>
          </div>
        </div>

        {/* Pharmacy FAQs */}
        <div className="mx-auto mt-16 max-w-4xl px-4 sm:px-6">
          <h2 className="mb-5 text-center font-display text-2xl font-bold text-ink-950 sm:text-3xl">
            BBT Pharma FAQs
          </h2>
          <FaqAccordion items={PHARMA_FAQS} />
        </div>
      </section>
    </>
  );
}
