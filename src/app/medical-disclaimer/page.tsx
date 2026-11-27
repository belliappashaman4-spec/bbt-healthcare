import { ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getSiteSettings } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Medical Disclaimer | BBT Healthcare, Hebbagodi",
  description:
    "Important medical information disclaimer and emergency guidance for visitors of the BBT Healthcare, Hebbagodi website.",
  path: "/medical-disclaimer",
});

export default async function MedicalDisclaimerPage() {
  const settings = await getSiteSettings();

  return (
    <section className="bg-surface-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Medical Disclaimer", path: "/medical-disclaimer" },
          ]}
        />

        <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-10">
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-urgent-50 p-4 text-sm text-urgent-700">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
            <p>
              <strong>Medical Emergency:</strong> If you think you may have a
              medical emergency, call <strong>108</strong> immediately or go to
              the nearest 24/7 emergency hospital department.
            </p>
          </div>

          <h1 className="font-display text-3xl font-extrabold text-ink-950">
            Medical Disclaimer
          </h1>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-ink-700">
            <p>
              All medical, surgical, diagnostic, and day-care content published
              on the {settings.hospital_name} ({settings.locality},{" "}
              {settings.city}) website is intended solely for general patient
              information and educational awareness.
            </p>
            <p>
              Nothing on this website should be interpreted as a medical
              diagnosis, treatment prescription, or substitute for an in-person
              consultation with a qualified, registered medical practitioner.
              Individual clinical outcomes depend on patient-specific factors
              that can only be assessed during formal clinical evaluation.
            </p>
            <p>
              Booking an online appointment or sending a website enquiry does
              not create a doctor–patient relationship until you are formally
              registered and evaluated by a clinician at{" "}
              {settings.hospital_name}. Never disregard professional medical
              advice or delay seeking urgent care because of information read
              online.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
