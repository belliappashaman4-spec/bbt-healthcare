"use client";

import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { formatPhoneHref, formatWhatsAppHref } from "@/lib/hospital-config";
import type { SiteSettings } from "@/types/hospital";

export function FloatingActions({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const phoneHref = formatPhoneHref(settings.phone);
  const waHref = formatWhatsAppHref(
    settings.whatsapp_number,
    `Hello ${settings.hospital_name} (${settings.locality}), I would like to enquire about an appointment.`
  );

  return (
    <>
      {/* Desktop Floating WhatsApp + Sticky Book Pill */}
      <div className="no-print fixed bottom-6 right-6 z-30 hidden flex-col items-end gap-2.5 md:flex">
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
            className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/20 transition hover:bg-[#15803D]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Enquiry
          </a>
        ) : (
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/20 transition hover:bg-[#15803D]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Patient Enquiry
          </Link>
        )}

        {pathname !== "/appointments" && (
          <Link
            href="/appointments"
            className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-950/25 transition hover:bg-brand-800"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Book Appointment
          </Link>
        )}
      </div>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-3 gap-2">
          {phoneHref ? (
            <a
              href={phoneHref}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-ink-900"
            >
              <Phone className="h-4 w-4 text-brand-800" aria-hidden="true" />
              Call
            </a>
          ) : (
            <Link
              href="/contact"
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-ink-900"
            >
              <Phone className="h-4 w-4 text-brand-800" aria-hidden="true" />
              Contact
            </Link>
          )}

          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] py-2.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          ) : (
            <Link
              href="/contact#enquiry-form"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] py-2.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire
            </Link>
          )}

          <Link
            href="/appointments"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-brand-900 py-2.5 text-xs font-semibold text-white"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Book OPD
          </Link>
        </div>
      </div>
    </>
  );
}
