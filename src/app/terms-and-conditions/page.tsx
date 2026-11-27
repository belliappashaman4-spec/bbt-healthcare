import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getSiteSettings } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms and Conditions | BBT Healthcare, Hebbagodi",
  description:
    "Website usage terms, appointment scheduling terms, and intellectual property notices for BBT Healthcare, Hebbagodi, Bengaluru.",
  path: "/terms-and-conditions",
});

export default async function TermsPage() {
  const settings = await getSiteSettings();

  return (
    <section className="bg-surface-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Terms & Conditions", path: "/terms-and-conditions" },
          ]}
        />

        <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-10">
          <h1 className="font-display text-3xl font-extrabold text-ink-950">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-xs text-ink-500">
            {settings.hospital_name}, {settings.locality}, {settings.city}
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-700">
            <section>
              <h2 className="font-display text-lg font-bold text-ink-950">
                1. Website Purpose
              </h2>
              <p className="mt-2">
                This website provides general information regarding verified
                clinical specialities, day-care and diagnostic services, and
                online outpatient appointment requests at{" "}
                {settings.hospital_name}, Hebbagodi, Bengaluru.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-950">
                2. Online Appointment Requests
              </h2>
              <p className="mt-2">
                Submitting an online appointment form reserves a provisional
                slot subject to desk verification and consultant availability.
                In the event of an urgent surgical case or unavoidable schedule
                change, our reception team will contact you to reschedule at the
                earliest convenience.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-950">
                3. No Emergency Triage via Online Forms
              </h2>
              <p className="mt-2">
                Online booking and contact forms are not monitored continuously
                for life-threatening emergencies. Patients experiencing urgent
                symptoms must seek immediate in-person emergency care or call
                108.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-950">
                4. Acceptable Use
              </h2>
              <p className="mt-2">
                Users agree not to submit fraudulent bookings, automated spam,
                or attempt unauthorized access to hospital administrative
                systems. Rate limiting and security monitoring are enforced on
                all public endpoints.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-950">
                5. Governing Law
              </h2>
              <p className="mt-2">
                These terms are governed by the laws of India, with jurisdiction
                in Bengaluru, Karnataka.
              </p>
            </section>
          </div>
        </article>
      </div>
    </section>
  );
}
