import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldAlert,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { getSiteSettings } from "@/lib/data";
import { formatPhoneHref, formatWhatsAppHref } from "@/lib/hospital-config";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact BBT Healthcare, Hebbagodi | Address, Directions, Phone & WhatsApp",
  description:
    "Contact BBT Healthcare in Hebbagodi, Bengaluru. View address, Google Maps directions, OPD timings, Trauma Care contact information, WhatsApp enquiry, and online enquiry form.",
  path: "/contact",
  keywords: [
    "BBT Healthcare Hebbagodi address",
    "BBT Healthcare phone number",
    "hospital directions Hebbagodi Electronic City",
  ],
});

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const phoneHref = formatPhoneHref(settings.phone);
  const emergencyHref = formatPhoneHref(
    settings.emergency_phone || settings.phone
  );
  const waHref = formatWhatsAppHref(
    settings.whatsapp_number,
    `Hello ${settings.hospital_name} (${settings.locality}), I have an enquiry.`
  );

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          title: `Contact ${settings.hospital_name}, ${settings.locality}`,
          description: `Address, phone, WhatsApp, Google Maps directions, and contact form for ${settings.hospital_name}, Hebbagodi, Bengaluru.`,
          path: "/contact",
        })}
      />

      <section className="border-b border-slate-200/80 bg-brand-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Contact Us", path: "/contact" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">
              Patient Help Desk
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">
              Contact BBT Healthcare, Hebbagodi
            </h1>
            <p className="mt-4 text-base text-brand-100/85 sm:text-lg">
              Reach our reception desk for OPD scheduling, day-care availability,
              diagnostic inquiries, or directions from Electronic City,
              Bommasandra, and Hosur Road.
            </p>
          </div>
        </div>
      </section>

      {/* Trauma & Emergency Guidance Banner */}
      <section
        id="trauma-triage"
        className="scroll-mt-24 border-b border-red-200 bg-urgent-50 py-6"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-urgent-700" />
            <div>
              <h2 className="font-display text-base font-bold text-urgent-700">
                Trauma Care &amp; Emergency Triage Distinction
              </h2>
              <p className="mt-1 max-w-3xl text-sm text-red-900/90">
                {settings.emergency_note}
              </p>
            </div>
          </div>
          {emergencyHref && (
            <a
              href={emergencyHref}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-urgent-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
            >
              <Phone className="h-4 w-4" />
              Call Desk: {settings.emergency_phone || settings.phone}
            </a>
          )}
        </div>
      </section>

      {/* Contact Cards + Form */}
      <section className="bg-surface-ivory py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Left Details Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
              <h2 className="font-display text-xl font-bold text-ink-950">
                Hospital Details
              </h2>

              <div className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-900">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-ink-950">Location</p>
                    <p className="mt-0.5 text-ink-600">{settings.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-900">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-ink-950">Phone Numbers</p>
                    {phoneHref && (
                      <a
                        href={phoneHref}
                        className="mt-0.5 block font-mono font-semibold text-brand-900 hover:underline"
                      >
                        Primary: {settings.phone}
                      </a>
                    )}
                    {emergencyHref &&
                      settings.emergency_phone &&
                      settings.emergency_phone !== settings.phone && (
                        <a
                          href={emergencyHref}
                          className="mt-1 block font-mono font-medium text-ink-700 hover:text-brand-900 hover:underline"
                        >
                          Alternate: {settings.emergency_phone}
                        </a>
                      )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-900">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-ink-950">Email</p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="mt-0.5 block text-brand-900 hover:underline"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-900">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-ink-950">Opening Hours</p>
                    <p className="mt-0.5 text-ink-600">{settings.opd_hours}</p>
                    <p className="mt-1 text-xs text-ink-500">
                      {settings.daycare_hours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                <a
                  href={settings.google_maps_directions_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-800"
                >
                  <Navigation className="h-4 w-4" />
                  Google Maps Directions
                </a>

                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Enquiry
                  </a>
                )}

                {settings.google_profile_url && (
                  <a
                    href={settings.google_profile_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-ink-800 hover:bg-slate-50"
                  >
                    Google Profile
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactEnquiryForm source="contact_page" />
          </div>
        </div>

        {/* Full-Width Map */}
        <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
            <iframe
              title="BBT Healthcare Hebbagodi Location Map"
              src={settings.google_maps_embed_url}
              className="h-[400px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
