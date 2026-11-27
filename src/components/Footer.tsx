import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";
import { HospitalLogo } from "@/components/HospitalLogo";
import { formatPhoneHref } from "@/lib/hospital-config";
import type { Department, SiteSettings } from "@/types/hospital";

interface FooterProps {
  settings: SiteSettings;
  departments: Department[];
}

export function Footer({ settings, departments }: FooterProps) {
  const phoneHref = formatPhoneHref(settings.phone);
  const altPhoneHref = formatPhoneHref(settings.emergency_phone);
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-brand-950/10 bg-brand-950 text-brand-100/90">
      {/* Emergency distinction strip */}
      <div className="border-b border-white/10 bg-brand-900/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-brand-50/90 sm:text-sm">
              <strong className="font-semibold text-white">
                Medical Emergency Notice:
              </strong>{" "}
              {settings.emergency_note}
            </p>
          </div>
          <Link
            href="/appointments"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-4 py-2 text-xs font-semibold text-brand-950 transition hover:bg-brand-50 sm:text-sm"
          >
            Book Planned OPD Visit
          </Link>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12">
        {/* Brand & NAP Column */}
        <div className="space-y-5 lg:col-span-4">
          <HospitalLogo
            hospitalName={settings.hospital_name}
            locality={`${settings.locality}, ${settings.city}`}
            logoUrl={settings.logo_url}
            variant="light"
          />
          <p className="text-sm leading-relaxed text-brand-100/75">
            {settings.tagline}. Serving families and professionals across
            Hebbagodi, Electronic City, Bommasandra, and Hosur Road with
            multidisciplinary consultations, Premium Day Care, Minor OT, and
            in-house diagnostics.
          </p>

          <address className="space-y-2.5 not-italic text-sm text-brand-100/85">
            <p className="flex items-start gap-2.5">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-accent-500"
                aria-hidden="true"
              />
              <span>{settings.address}</span>
            </p>
            {phoneHref && (
              <p className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-500"
                  aria-hidden="true"
                />
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono">
                  <a href={phoneHref} className="hover:text-white">
                    {settings.phone}
                  </a>
                  {altPhoneHref &&
                    settings.emergency_phone !== settings.phone && (
                      <>
                        <span className="text-brand-100/40">/</span>
                        <a href={altPhoneHref} className="hover:text-white">
                          {settings.emergency_phone}
                        </a>
                      </>
                    )}
                </span>
              </p>
            )}
            {settings.email && (
              <p className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-accent-500"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-white"
                >
                  {settings.email}
                </a>
              </p>
            )}
            <p className="flex items-start gap-2.5">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-500"
                aria-hidden="true"
              />
              <span>{settings.opd_hours}</span>
            </p>
          </address>

          {settings.google_profile_url && (
            <a
              href={settings.google_profile_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              View Google Business Profile
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Specialities Column */}
        <div className="lg:col-span-3">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Specialities
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-brand-100/75">
            {departments.map((dept) => (
              <li key={dept.slug}>
                <Link
                  href={`/specialities/${dept.slug}`}
                  className="transition hover:text-white"
                >
                  {dept.short_name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Facilities & Patient Care Column */}
        <div className="lg:col-span-3">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Patient Services
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-brand-100/75">
            <li>
              <Link href="/metabolic-disorders" className="font-semibold text-[#7DE0FF] transition hover:text-white">
                Metabolic Disorders Clinic
              </Link>
            </li>
            <li>
              <Link href="/appointments" className="transition hover:text-white">
                Book an Appointment
              </Link>
            </li>
            <li>
              <Link href="/facilities" className="transition hover:text-white">
                Trauma Care & Minor OT
              </Link>
            </li>
            <li>
              <Link href="/facilities#daycare" className="transition hover:text-white">
                Premium Day Care & Monitoring
              </Link>
            </li>
            <li>
              <Link href="/facilities#diagnostics" className="transition hover:text-white">
                Blood Investigation Lab & ECG
              </Link>
            </li>
            <li>
              <Link href="/facilities#procedures" className="transition hover:text-white">
                Oxygen, Nebulization & Nursing
              </Link>
            </li>
            <li>
              <Link href="/doctors" className="transition hover:text-white">
                Our Doctors & Consultants
              </Link>
            </li>
            <li>
              <Link href="/patient-information" className="transition hover:text-white">
                Patient Information Guide
              </Link>
            </li>
            <li>
              <Link href="/bbt-pharma" className="font-semibold text-emerald-300 transition hover:text-white">
                BBT Pharma (Free Delivery)
              </Link>
            </li>
            <li>
              <Link href="/health-packages" className="transition hover:text-white">
                Health Packages
              </Link>
            </li>
          </ul>
        </div>

        {/* Hospital & Legal Column */}
        <div className="lg:col-span-2">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Hospital & Legal
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-brand-100/75">
            <li>
              <Link href="/about" className="transition hover:text-white">
                About BBT Healthcare
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="transition hover:text-white">
                Facility Gallery
              </Link>
            </li>
            <li>
              <Link href="/faqs" className="transition hover:text-white">
                FAQs
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-white">
                Contact & Directions
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="transition hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="transition hover:text-white">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/medical-disclaimer" className="transition hover:text-white">
                Medical Disclaimer
              </Link>
            </li>
            <li>
              <Link
                href="/admin/login"
                className="text-brand-100/55 transition hover:text-white"
              >
                Staff Portal
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 pb-24 text-xs text-brand-100/60 sm:px-6 md:flex-row md:pb-5">
          <p>
            © {year} {settings.hospital_name}, {settings.locality},{" "}
            {settings.city}. All rights reserved.
          </p>
          <p>
            Medical information on this website is for patient education and does
            not replace an in-person clinical diagnosis.
          </p>
        </div>
      </div>
    </footer>
  );
}
