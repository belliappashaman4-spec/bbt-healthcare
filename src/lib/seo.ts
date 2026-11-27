import type { Metadata } from "next";
import { SITE_URL } from "@/lib/hospital-config";
import type { Department, Doctor, SiteSettings } from "@/types/hospital";

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const canonicalUrl = `${SITE_URL}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "BBT Healthcare, Hebbagodi",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${SITE_URL}/images/bbt-reception.jpg`,
          width: 583,
          height: 1024,
          alt: "BBT Healthcare Reception in Hebbagodi, Electronic City, Bengaluru",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/images/bbt-reception.jpg`],
    },
  };
}

export function buildHospitalJsonLd(
  settings: SiteSettings,
  departments: Department[]
) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Hospital", "MedicalClinic", "MedicalOrganization", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: settings.hospital_name,
    slogan: "Care. Compassion. Commitment.",
    description: settings.tagline,
    url: SITE_URL,
    logo: `${SITE_URL}/images/bbt-logo.png`,
    image: `${SITE_URL}/images/bbt-reception.jpg`,
    email: settings.email || undefined,
    telephone: settings.phone || undefined,
    contactPoint: [
      ...(settings.phone
        ? [
            {
              "@type": "ContactPoint",
              telephone: settings.phone,
              contactType: "appointments",
              areaServed: "IN",
              availableLanguage: ["English", "Kannada", "Hindi"],
            },
          ]
        : []),
      ...(settings.emergency_phone &&
      settings.emergency_phone !== settings.phone
        ? [
            {
              "@type": "ContactPoint",
              telephone: settings.emergency_phone,
              contactType: "customer support",
              areaServed: "IN",
              availableLanguage: ["English", "Kannada", "Hindi"],
            },
          ]
        : []),
    ],
    sameAs: settings.google_profile_url ? [settings.google_profile_url] : undefined,
    hasMap: settings.google_maps_directions_url || undefined,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "21:00",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: `${settings.locality}, ${settings.city}`,
      addressRegion: settings.state,
      postalCode: settings.postal_code,
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Place", name: "Neotown, Electronic City, Bengaluru" },
      { "@type": "Place", name: "Thirupalya Main Road, Hebbagodi, Bengaluru" },
      { "@type": "Place", name: "Hebbagodi, Bengaluru" },
      { "@type": "Place", name: "Electronic City, Bengaluru" },
      { "@type": "Place", name: "Bommasandra, Bengaluru" },
      { "@type": "Place", name: "Hosur Road, Bengaluru" },
      { "@type": "Place", name: "Chandapura, Bengaluru" },
    ],
    availableService: departments.map((dept) => ({
      "@type": "MedicalSpecialty",
      name: dept.name,
      url: `${SITE_URL}/specialities/${dept.slug}`,
    })),
  };

  return data;
}

export function buildWebsiteJsonLd(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: `${settings.hospital_name} — ${settings.locality}, ${settings.city}`,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function buildWebPageJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildSpecialtyJsonLd(
  department: Department,
  settings: SiteSettings
) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalSpecialty",
    name: department.name,
    description: department.summary,
    url: `${SITE_URL}/specialities/${department.slug}`,
    provider: {
      "@type": "MedicalOrganization",
      name: settings.hospital_name,
      url: SITE_URL,
    },
  };
}

export function buildPhysicianJsonLd(
  doctor: Doctor,
  departmentName: string,
  settings: SiteSettings
) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.full_name,
    jobTitle: doctor.designation,
    description: doctor.bio || `${doctor.designation} in ${departmentName} at ${settings.hospital_name}, Hebbagodi.`,
    medicalSpecialty: departmentName,
    url: `${SITE_URL}/doctors/${doctor.slug}`,
    image: doctor.photo_url || undefined,
    worksFor: {
      "@type": "Hospital",
      name: settings.hospital_name,
      url: SITE_URL,
    },
  };
}

export function buildFaqJsonLd(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
