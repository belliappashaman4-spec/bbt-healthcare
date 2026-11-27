import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ShieldCheck,
  TestTubes,
} from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { getVerifiedHealthPackages } from "@/lib/data";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Health Packages & Preventive Diagnostics | BBT Healthcare, Hebbagodi",
  description:
    "View verified preventive health packages or arrange physician-guided blood investigations and 12-lead ECG at BBT Healthcare, Hebbagodi, Bengaluru.",
  path: "/health-packages",
});

export default async function HealthPackagesPage() {
  const packages = await getVerifiedHealthPackages();

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          title: "Health Packages — BBT Healthcare, Hebbagodi",
          description:
            "Verified health checkup packages and preventive blood investigation services at BBT Healthcare, Hebbagodi.",
          path: "/health-packages",
        })}
      />

      <section className="border-b border-slate-200/80 bg-brand-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Health Packages", path: "/health-packages" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">
              Preventive Care &amp; Diagnostics
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">
              Health Packages &amp; Preventive Screening
            </h1>
            <p className="mt-4 text-base text-brand-100/85 sm:text-lg">
              We publish fixed health checkup bundles strictly after tariff and
              parameter verification by hospital administration.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {packages.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {packages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="clinical-card flex flex-col justify-between rounded-3xl p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-900">
                        {pkg.parameters_count
                          ? `${pkg.parameters_count} Parameters`
                          : "Verified Package"}
                      </span>
                      {pkg.fasting_required && (
                        <span className="text-xs font-medium text-ink-500">
                          Fasting required
                        </span>
                      )}
                    </div>
                    <h2 className="mt-4 font-display text-xl font-bold text-ink-950">
                      {pkg.title}
                    </h2>
                    {pkg.subtitle && (
                      <p className="mt-1 text-sm text-ink-600">{pkg.subtitle}</p>
                    )}
                    {typeof pkg.price_inr === "number" && (
                      <p className="mt-4 font-display text-3xl font-extrabold text-brand-900">
                        ₹{pkg.price_inr.toLocaleString("en-IN")}
                      </p>
                    )}

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-ink-600">
                      {pkg.included_tests.map((test) => (
                        <li key={test} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                          <span>{test}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/appointments?department=fac-blood-lab"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    Book Health Check
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-900">
                  <TestTubes className="h-6 w-6" />
                </div>
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-600">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Physician-Guided Preventive Testing Available
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-bold text-ink-950">
                    Custom Blood Investigations &amp; ECG Tailored to Your Needs
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600 sm:text-base">
                    BBT Healthcare does not publish unverified promotional
                    pricing online. Instead of one-size-fits-all bundles, you
                    can consult our General Physician, Internal Medicine, or
                    Cardiology team in Hebbagodi for tailored blood
                    investigations and resting 12-lead ECG through our in-house
                    diagnostic facility. Verified seasonal or annual packages
                    appear on this page as soon as published by hospital
                    administration.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/appointments?department=fac-blood-lab"
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
                    >
                      <CalendarCheck className="h-4 w-4" />
                      Book Blood Lab / ECG Visit
                    </Link>
                    <Link
                      href="/contact#enquiry-form"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-ink-800 hover:bg-slate-50"
                    >
                      Enquire About Current Tariffs
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
