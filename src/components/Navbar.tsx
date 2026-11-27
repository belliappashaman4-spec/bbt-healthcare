"use client";

import {
  CalendarCheck,
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  Menu,
  Phone,
  ShieldAlert,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HospitalLogo } from "@/components/HospitalLogo";
import { ClinicalIcon } from "@/components/IconMap";
import { formatPhoneHref } from "@/lib/hospital-config";
import type { Department, SiteSettings } from "@/types/hospital";

interface NavbarProps {
  settings: SiteSettings;
  departments: Department[];
}

export function Navbar({ settings, departments }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [specOpen, setSpecOpen] = useState(false);

  const phoneHref = formatPhoneHref(settings.phone);
  const emergencyHref = formatPhoneHref(
    settings.emergency_phone || settings.phone
  );

  const navLinks = [
    { label: "Facilities", href: "/facilities" },
    { label: "Doctors", href: "/doctors" },
    { label: "Patient Info", href: "/patient-information" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "BBT Pharma", href: "/bbt-pharma" },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Optional hospital announcement banner */}
      {settings.announcement_bar && (
        <div className="bg-brand-950 px-4 py-1.5 text-center text-xs font-medium text-brand-50">
          {settings.announcement_bar}
        </div>
      )}

      {/* Top clinical utility strip */}
      <div className="hidden border-b border-slate-100 bg-surface-ivory lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs text-ink-600">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 font-medium text-ink-700">
              <MapPin className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
              {settings.locality}, {settings.city}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
              {settings.opd_hours}
            </span>
          </div>

          <div className="flex items-center gap-5">
            {settings.google_profile_url && (
              <a
                href={settings.google_profile_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ink-600 transition hover:text-brand-900"
              >
                Google Business Profile
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
            <Link
              href="/contact#trauma-triage"
              className="inline-flex items-center gap-1.5 rounded-full bg-urgent-50 px-2.5 py-0.5 font-semibold text-urgent-700 ring-1 ring-urgent-600/15 transition hover:bg-red-100"
            >
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              Trauma & Urgent Care
              {emergencyHref && (
                <span className="font-mono text-[11px]">
                  {settings.emergency_phone || settings.phone}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="rounded-lg focus-visible:outline-2"
          aria-label={`${settings.hospital_name} Home`}
        >
          <HospitalLogo
            hospitalName={settings.hospital_name}
            locality={`${settings.locality}, ${settings.city}`}
            logoUrl={settings.logo_url}
          />
        </Link>

        {/* Desktop Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {/* Specialities Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setSpecOpen(true)}
            onMouseLeave={() => setSpecOpen(false)}
          >
            <Link
              href="/specialities"
              onClick={() => setSpecOpen(false)}
              className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                pathname.startsWith("/specialities")
                  ? "bg-brand-50 text-brand-900"
                  : "text-ink-700 hover:bg-slate-50 hover:text-brand-900"
              }`}
              aria-expanded={specOpen}
            >
              Specialities
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  specOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </Link>

            {specOpen && (
              <div className="absolute left-0 top-full w-[640px] pt-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-brand-950/10">
                  <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <p className="font-display text-sm font-bold text-ink-950">
                        Verified Clinical & Surgical Specialities
                      </p>
                      <p className="text-xs text-ink-500">
                        Multispeciality OPD & Day Care in {settings.locality},{" "}
                        {settings.city}
                      </p>
                    </div>
                    <Link
                      href="/specialities"
                      onClick={() => setSpecOpen(false)}
                      className="text-xs font-semibold text-brand-800 hover:text-brand-950"
                    >
                      View all →
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    {departments.map((dept) => (
                      <Link
                        key={dept.slug}
                        href={`/specialities/${dept.slug}`}
                        onClick={() => setSpecOpen(false)}
                        className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-brand-50"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100/80 text-brand-900 transition group-hover:bg-brand-900 group-hover:text-white">
                          <ClinicalIcon name={dept.icon_name} className="h-4 w-4" />
                        </span>
                        <div>
                          <span className="block text-sm font-semibold text-ink-900 group-hover:text-brand-900">
                            {dept.short_name}
                          </span>
                          <span className="line-clamp-1 text-xs text-ink-500">
                            {dept.category}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {navLinks.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-brand-50 text-brand-900"
                    : "text-ink-700 hover:bg-slate-50 hover:text-brand-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          {phoneHref && (
            <a
              href={phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-semibold text-ink-800 transition hover:border-brand-700 hover:text-brand-900"
            >
              <Phone className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <span className="font-mono text-xs">{settings.phone}</span>
            </a>
          )}
          <Link
            href="/appointments"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-800"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Book Appointment
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-ink-800 lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-4 shadow-lg lg:hidden">
          <div className="mb-4 flex flex-col gap-2">
            <Link
              href="/appointments"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 px-4 py-3 text-sm font-semibold text-white"
            >
              <CalendarCheck className="h-4 w-4" />
              Book OPD Appointment
            </Link>
            <Link
              href="/contact#trauma-triage"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-urgent-50 px-4 py-2.5 text-sm font-semibold text-urgent-700 ring-1 ring-urgent-600/20"
            >
              <ShieldAlert className="h-4 w-4" />
              Trauma & Urgent Care Info
            </Link>
          </div>

          <div className="space-y-1">
            <Link
              href="/specialities"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-semibold text-ink-900 hover:bg-brand-50"
            >
              All Specialities ({departments.length})
            </Link>
            <div className="grid grid-cols-1 gap-1 pl-3">
              {departments.map((dept) => (
                <Link
                  key={dept.slug}
                  href={`/specialities/${dept.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-1.5 text-sm text-ink-600 hover:bg-brand-50 hover:text-brand-900"
                >
                  {dept.short_name}
                </Link>
              ))}
            </div>
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-base font-semibold text-ink-900 hover:bg-brand-50"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/gallery"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-semibold text-ink-900 hover:bg-brand-50"
            >
              Gallery
            </Link>
            <Link
              href="/faqs"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-semibold text-ink-900 hover:bg-brand-50"
            >
              FAQs
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
