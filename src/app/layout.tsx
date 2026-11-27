import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { WelcomePosterModal } from "@/components/WelcomePosterModal";
import { getDepartments, getSiteSettings } from "@/lib/data";
import { SITE_URL } from "@/lib/hospital-config";
import { buildHospitalJsonLd, buildWebsiteJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-code",
  weight: ["500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1E5F9A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BBT Healthcare, Hebbagodi | Multispeciality OPD, Day Care & Surgical Centre in Bengaluru",
    template: "%s | BBT Healthcare, Hebbagodi",
  },
  description:
    "BBT Healthcare in Hebbagodi, Bengaluru provides multispeciality consultations across 10 medical and surgical departments, Premium Day Care with tertiary monitoring, Trauma Care, Minor OT, Blood Investigations, ECG, Nursing, and In-House Pharmacy.",
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "BBT Healthcare, Hebbagodi",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, departments] = await Promise.all([
    getSiteSettings(),
    getDepartments(),
  ]);

  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-ink-900 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-brand-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <JsonLd data={buildHospitalJsonLd(settings, departments)} />
        <JsonLd data={buildWebsiteJsonLd(settings)} />

        <Navbar settings={settings} departments={departments} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer settings={settings} departments={departments} />
        <FloatingActions settings={settings} />
        <WelcomePosterModal settings={settings} />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
