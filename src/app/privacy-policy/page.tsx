import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getSiteSettings } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | BBT Healthcare, Hebbagodi",
  description:
    "How BBT Healthcare, Hebbagodi collects, protects, and minimises personal information submitted through appointment bookings and website enquiries.",
  path: "/privacy-policy",
});

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <section className="bg-surface-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]}
        />

        <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-10">
          <h1 className="font-display text-3xl font-extrabold text-ink-950">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs text-ink-500">
            Applies to {settings.hospital_name}, {settings.locality},{" "}
            {settings.city}
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-700">
            <section>
              <h2 className="font-display text-lg font-bold text-ink-950">
                1. Data Minimisation Principle
              </h2>
              <p className="mt-2">
                {settings.hospital_name} collects only the minimum personal
                contact details required to schedule an outpatient appointment
                or respond to your enquiry: patient name, mobile phone number,
                optional email address, preferred department/doctor, requested
                date and time, and a brief non-sensitive reason for your visit.
                Please do not submit detailed medical histories, diagnostic
                files, or government identification numbers through public web
                forms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-950">
                2. How Your Information Is Used
              </h2>
              <p className="mt-2">
                Information submitted via our website is used strictly to
                confirm, reschedule, or follow up on your requested hospital
                appointment or enquiry, prevent duplicate bookings, and improve
                patient service coordination. We never sell, rent, or trade
                patient contact data to third-party marketers.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-950">
                3. Security &amp; Access Controls
              </h2>
              <p className="mt-2">
                Appointment records and contact enquiries are stored in a
                secured PostgreSQL database protected by Row Level Security
                (RLS). Public website visitors cannot query or access patient
                records. Only authenticated, role-verified hospital staff can
                review bookings through the protected Staff Admin Dashboard over
                encrypted HTTPS connections.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-950">
                4. Cookies &amp; Analytics
              </h2>
              <p className="mt-2">
                Essential cookies are used solely to maintain authenticated
                sessions for hospital staff. Where Google Analytics 4 is
                configured, IP anonymization is enabled and no personally
                identifiable patient booking data is transmitted to analytics
                services.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-950">
                5. Data Correction or Deletion Requests
              </h2>
              <p className="mt-2">
                In alignment with India&apos;s Digital Personal Data Protection
                Act (DPDP Act), you may request correction or deletion of
                website enquiry or appointment contact details by emailing{" "}
                <a
                  href={`mailto:${settings.email}`}
                  className="font-semibold text-brand-900 underline"
                >
                  {settings.email}
                </a>{" "}
                or contacting our Hebbagodi reception desk directly.
              </p>
            </section>
          </div>
        </article>
      </div>
    </section>
  );
}
