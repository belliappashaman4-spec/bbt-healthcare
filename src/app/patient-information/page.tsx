import {
  BedDouble,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  ShieldAlert,
  TestTubes,
} from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Patient Information & Visiting Guide | BBT Healthcare, Hebbagodi",
  description:
    "Prepare for your OPD visit, Day Care monitoring stay, Minor OT procedure, or Blood Investigation & ECG at BBT Healthcare, Hebbagodi, Bengaluru.",
  path: "/patient-information",
});

export default function PatientInformationPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          title: "Patient Information — BBT Healthcare, Hebbagodi",
          description:
            "OPD checklist, Day Care process, diagnostic preparation, and patient rights at BBT Healthcare, Hebbagodi.",
          path: "/patient-information",
        })}
      />

      <section className="border-b border-slate-200/80 bg-brand-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Patient Information", path: "/patient-information" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">
              Patient Guide
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">
              Preparing for Your Visit
            </h1>
            <p className="mt-4 text-base text-brand-100/85 sm:text-lg">
              Everything patients and caregivers need to know before an OPD
              consultation, diagnostic blood test, Minor OT visit, or Premium
              Day Care stay at BBT Healthcare, Hebbagodi.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                icon: ClipboardCheck,
                title: "What to Bring to Your OPD Appointment",
                points: [
                  "A valid government-issued photo ID for registration.",
                  "Your current medication list (including dosages and supplements).",
                  "Recent blood investigation reports, ECGs, scans, or discharge summaries.",
                  "Your online booking reference number (e.g., BBT-YYYYMMDD-XXXX).",
                ],
              },
              {
                icon: TestTubes,
                title: "Preparing for Blood Investigations & ECG",
                points: [
                  "Fasting of 8–10 hours (plain water permitted) is generally advised for fasting blood glucose and lipid profile panels.",
                  "Inform our phlebotomy team if you take blood thinners or feel faint during blood draws.",
                  "For a resting 12-lead ECG, wear comfortable two-piece clothing and avoid heavy skin lotions on the chest.",
                  "Ask your doctor whether routine morning medications should be taken before fasting lab tests.",
                ],
              },
              {
                icon: BedDouble,
                title: "Premium Day Care & Minor OT Guidance",
                points: [
                  "An accompanying adult family member or caregiver is recommended for Minor OT cases and monitored Day Care visits.",
                  "Tertiary-grade bedside monitoring tracks heart rate, blood pressure, and SpO2 continuously during observation.",
                  "Written discharge instructions and prescriptions (available at our in-house pharmacy) are reviewed with you before leaving.",
                  "If continuous inpatient hospitalisation is clinically needed, our clinicians explain escalation steps transparently.",
                ],
              },
              {
                icon: FileText,
                title: "Patient Rights & Privacy Commitments",
                points: [
                  "Right to clear, jargon-free explanation of diagnosis, options, and expected costs.",
                  "Right to dignified, private consultation rooms and respectful nursing care.",
                  "Strict confidentiality of patient records and booking data — no public exposure of personal health details.",
                  "Right to seek a second opinion or request copies of your diagnostic reports.",
                ],
              },
            ].map((section) => (
              <div
                key={section.title}
                className="clinical-card rounded-3xl p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-900">
                  <section.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-ink-950">
                  {section.title}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-600">
                  {section.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-red-200 bg-urgent-50 p-7 md:flex-row md:items-center">
            <div className="flex items-start gap-3.5">
              <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-urgent-700" />
              <div>
                <h2 className="font-display text-lg font-bold text-urgent-700">
                  When to Seek Immediate Emergency Care
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-red-900/90">
                  If you or a loved one experiences sudden severe chest pain,
                  facial drooping or limb weakness, severe breathing failure,
                  uncontrolled bleeding, or loss of consciousness, dial{" "}
                  <strong>108</strong> immediately or proceed to the nearest
                  24/7 emergency casualty.
                </p>
              </div>
            </div>
            <Link
              href="/appointments"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Routine Visit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
