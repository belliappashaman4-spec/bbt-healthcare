"use client";

import {
  AlertCircle,
  Building2,
  CalendarCheck,
  Check,
  Clock,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  MessageSquare,
  Plus,
  RefreshCw,
  Settings,
  Star,
  Stethoscope,
  Trash2,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type {
  AppointmentRecord,
  Department,
  Doctor,
  EnquiryRecord,
  SiteSettings,
  VerifiedReview,
} from "@/types/hospital";

interface AdminSlotRow {
  id: string;
  day_of_week: number | null;
  specific_date: string | null;
  department_slug: string | null;
  doctor_id: string | null;
  slot_time: string;
  slot_label: string;
  max_bookings: number;
  is_blocked: boolean;
  block_reason: string;
}

interface OverviewPayload {
  admin: { email: string; full_name: string; role: string };
  integrations: {
    supabase: boolean;
    supabaseServiceRole: boolean;
    googleSheets: boolean;
    googleCalendar: boolean;
    googleSyncMode: string;
    email: boolean;
    whatsappCloudApi: boolean;
    ga4: boolean;
  };
  appointments: AppointmentRecord[];
  enquiries: EnquiryRecord[];
  doctors: Doctor[];
  departments: Department[];
  slots: AdminSlotRow[];
  settings: SiteSettings | null;
  reviews: VerifiedReview[];
}

type TabKey =
  | "overview"
  | "appointments"
  | "slots"
  | "doctors"
  | "departments"
  | "enquiries"
  | "settings";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function AdminDashboardClient() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [data, setData] = useState<OverviewPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [banner, setBanner] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  // Appointments filters
  const [apptFilter, setApptFilter] = useState<string>("all");
  const [apptSearch, setApptSearch] = useState("");

  // New Doctor Form
  const [docForm, setDocForm] = useState({
    full_name: "",
    designation: "",
    qualifications: "",
    registration_number: "",
    department_slug: "general-physician",
    experience_years: "",
    consultation_timings: "Mon – Sat: 10:00 AM – 2:00 PM",
    bio: "",
  });

  // New Slot Override Form
  const [slotForm, setSlotForm] = useState({
    specific_date: "",
    slot_time: "10:00",
    slot_label: "10:00 AM",
    max_bookings: 0,
    is_blocked: true,
    block_reason: "Doctor unavailable / Holiday",
  });

  // Editable Department State
  const [editingDept, setEditingDept] = useState<Department | null>(null);

  // Editable Settings State
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings | null>(null);

  // New Verified Review Form
  const [reviewForm, setReviewForm] = useState({
    author_name: "",
    rating: 5,
    review_text: "",
    review_date: "",
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview");
      if (res.status === 401 || res.status === 403) {
        router.push("/admin/login");
        return;
      }
      const json = (await res.json()) as OverviewPayload;
      setData(json);
      if (json.settings) setSettingsDraft(json.settings);
    } catch {
      setBanner({ type: "err", text: "Failed to load dashboard data." });
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleSignOut() {
    const supabase = createSupabaseBrowserClient();
    await supabase?.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  function flash(type: "ok" | "err", text: string) {
    setBanner({ type, text });
    setTimeout(() => setBanner(null), 4500);
  }

  async function handleBulkGoogleSync() {
    const res = await fetch("/api/admin/google-sync", { method: "POST" });
    const json = await res.json();
    if (!res.ok) {
      flash("err", json.error || "Google sync failed.");
      return;
    }
    flash(
      "ok",
      `Synced ${json.syncedCount} appointment(s) to Google Sheet & Calendar (${json.failedCount} failed).`
    );
    loadData();
  }

  async function updateAppointmentStatus(
    id: string,
    status: AppointmentRecord["status"],
    staff_notes?: string
  ) {
    const res = await fetch(`/api/admin/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, ...(staff_notes !== undefined ? { staff_notes } : {}) }),
    });
    if (!res.ok) {
      flash("err", "Could not update appointment status.");
      return;
    }
    flash("ok", `Appointment marked as ${status}.`);
    loadData();
  }

  async function updateEnquiryStatus(
    id: string,
    status: EnquiryRecord["status"]
  ) {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      flash("err", "Could not update enquiry.");
      return;
    }
    flash("ok", `Enquiry marked as ${status.replace("_", " ")}.`);
    loadData();
  }

  async function handleAddDoctor(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/doctors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...docForm,
        experience_years: docForm.experience_years
          ? Number(docForm.experience_years)
          : null,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      flash("err", json.error || "Failed to add doctor.");
      return;
    }
    flash("ok", `Added ${docForm.full_name}.`);
    setDocForm({
      full_name: "",
      designation: "",
      qualifications: "",
      registration_number: "",
      department_slug: "general-physician",
      experience_years: "",
      consultation_timings: "Mon – Sat: 10:00 AM – 2:00 PM",
      bio: "",
    });
    loadData();
  }

  async function toggleDoctorActive(doc: Doctor) {
    const res = await fetch(`/api/admin/doctors/${doc.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !doc.is_active }),
    });
    if (res.ok) {
      flash("ok", `${doc.full_name} updated.`);
      loadData();
    }
  }

  async function deleteDoctor(id: string) {
    if (!confirm("Remove this doctor profile permanently?")) return;
    const res = await fetch(`/api/admin/doctors/${id}`, { method: "DELETE" });
    if (res.ok) {
      flash("ok", "Doctor profile deleted.");
      loadData();
    }
  }

  async function handleSaveDepartment(e: React.FormEvent) {
    e.preventDefault();
    if (!editingDept) return;
    const res = await fetch(`/api/admin/departments/${editingDept.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: editingDept.name,
        short_name: editingDept.short_name,
        summary: editingDept.summary,
        introduction: editingDept.introduction,
        seo_title: editingDept.seo_title,
        seo_description: editingDept.seo_description,
        is_active: editingDept.is_active,
      }),
    });
    if (!res.ok) {
      flash("err", "Failed to save department updates.");
      return;
    }
    flash("ok", `${editingDept.short_name} updated.`);
    setEditingDept(null);
    loadData();
  }

  async function handleAddSlotRule(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/slots", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        specific_date: slotForm.specific_date || null,
        slot_time: slotForm.slot_time,
        slot_label: slotForm.slot_label,
        max_bookings: Number(slotForm.max_bookings),
        is_blocked: slotForm.is_blocked,
        block_reason: slotForm.block_reason,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      flash("err", json.error || "Failed to add slot rule.");
      return;
    }
    flash("ok", "Slot rule saved.");
    loadData();
  }

  async function toggleSlotBlock(slot: AdminSlotRow) {
    const res = await fetch(`/api/admin/slots/${slot.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_blocked: !slot.is_blocked }),
    });
    if (res.ok) {
      flash("ok", "Slot availability toggled.");
      loadData();
    }
  }

  async function deleteSlotRule(id: string) {
    const res = await fetch(`/api/admin/slots/${id}`, { method: "DELETE" });
    if (res.ok) {
      flash("ok", "Slot rule removed.");
      loadData();
    }
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settingsDraft) return;
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settingsDraft),
    });
    const json = await res.json();
    if (!res.ok) {
      flash("err", json.error || "Failed to save settings.");
      return;
    }
    flash("ok", "Hospital contact details & website settings updated.");
    loadData();
  }

  async function handleAddReview(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...reviewForm,
        review_date: reviewForm.review_date || null,
        is_verified: true,
        is_published: true,
      }),
    });
    if (!res.ok) {
      flash("err", "Unable to add verified review.");
      return;
    }
    flash("ok", "Verified Google review published.");
    setReviewForm({ author_name: "", rating: 5, review_text: "", review_date: "" });
    loadData();
  }

  async function deleteReview(id: string) {
    const res = await fetch(`/api/admin/reviews/${id}`, { method: "DELETE" });
    if (res.ok) {
      flash("ok", "Review removed.");
      loadData();
    }
  }

  if (loading && !data) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-brand-800" />
      </div>
    );
  }

  if (!data) return null;

  const pendingAppointments = data.appointments.filter(
    (a) => a.status === "pending"
  ).length;
  const confirmedAppointments = data.appointments.filter(
    (a) => a.status === "confirmed"
  ).length;
  const newEnquiries = data.enquiries.filter((e) => e.status === "new").length;

  const filteredAppointments = data.appointments.filter((a) => {
    const matchesStatus = apptFilter === "all" || a.status === apptFilter;
    const q = apptSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      a.patient_name.toLowerCase().includes(q) ||
      a.booking_ref.toLowerCase().includes(q) ||
      a.phone.toLowerCase().includes(q) ||
      a.department_name.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const tabs: { key: TabKey; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "appointments", label: "Appointments", icon: CalendarCheck, badge: pendingAppointments },
    { key: "slots", label: "Slots", icon: Clock },
    { key: "doctors", label: "Doctors", icon: Stethoscope },
    { key: "departments", label: "Departments", icon: Building2 },
    { key: "enquiries", label: "Enquiries", icon: MessageSquare, badge: newEnquiries },
    { key: "settings", label: "Settings & Reviews", icon: Settings },
  ];

  return (
    <section className="min-h-screen bg-surface-ivory py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top Bar */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              BBT Healthcare Staff Console · {data.admin.role}
            </p>
            <h1 className="font-display text-2xl font-bold text-ink-950">
              Hospital Operations Dashboard
            </h1>
            <p className="text-xs text-ink-500">
              Signed in as {data.admin.full_name} ({data.admin.email})
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-ink-700 hover:bg-slate-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-xl bg-ink-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-ink-950"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {banner && (
          <div
            role="status"
            className={`mt-4 flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-medium ${
              banner.type === "ok"
                ? "border-accent-600/30 bg-accent-50 text-accent-600"
                : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            {banner.text}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-brand-900 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-ink-700 hover:bg-brand-50"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
                {typeof tab.badge === "number" && tab.badge > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      active ? "bg-white/20 text-white" : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ================================================================ */}
        {/* TAB 1: OVERVIEW                                                  */}
        {/* ================================================================ */}
        {activeTab === "overview" && (
          <div className="mt-6 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Pending Bookings", value: pendingAppointments },
                { label: "Confirmed Bookings", value: confirmedAppointments },
                { label: "Active Doctors", value: data.doctors.filter((d) => d.is_active).length },
                { label: "Unread Enquiries", value: newEnquiries },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <p className="text-xs font-medium text-ink-500">{stat.label}</p>
                  <p className="mt-2 font-display text-3xl font-extrabold text-brand-900">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Integrations Health */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-display text-lg font-bold text-ink-950">
                    System &amp; Notification Integrations Status
                  </h2>
                  <p className="text-xs text-ink-500">
                    Google Sheet &amp; Calendar sync targets{" "}
                    <code>bbt.healthcare@gmail.com</code>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleBulkGoogleSync}
                  className="inline-flex items-center gap-1.5 self-start rounded-xl bg-brand-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-800 sm:self-auto"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Sync All to Google Sheet &amp; Calendar
                </button>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { name: "Supabase PostgreSQL", ok: data.integrations.supabase && data.integrations.supabaseServiceRole },
                  { name: "Google Sheets Sync", ok: data.integrations.googleSheets },
                  { name: "Google Calendar Sync", ok: data.integrations.googleCalendar },
                  { name: "Email (Resend API)", ok: data.integrations.email },
                  { name: "WhatsApp Cloud API", ok: data.integrations.whatsappCloudApi },
                  { name: "Google Analytics 4", ok: data.integrations.ga4 },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-ivory px-4 py-3 text-xs"
                  >
                    <span className="font-semibold text-ink-800">{item.name}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-semibold ${
                        item.ok
                          ? "bg-accent-50 text-accent-600"
                          : "bg-amber-50 text-amber-800"
                      }`}
                    >
                      {item.ok ? "Active" : "Not Configured"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 2: APPOINTMENTS                                              */}
        {/* ================================================================ */}
        {activeTab === "appointments" && (
          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                {["all", "pending", "confirmed", "completed", "rejected", "cancelled"].map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setApptFilter(st)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                        apptFilter === st
                          ? "bg-brand-900 text-white"
                          : "bg-slate-100 text-ink-700 hover:bg-slate-200"
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
              <input
                type="search"
                value={apptSearch}
                onChange={(e) => setApptSearch(e.target.value)}
                placeholder="Search patient, ref, phone…"
                className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs text-ink-900 focus:border-brand-700 focus:outline-none"
              />
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-xs">
                <thead className="border-b border-slate-200 text-ink-500 uppercase">
                  <tr>
                    <th className="py-3 pr-3">Ref &amp; Slot</th>
                    <th className="py-3 pr-3">Patient</th>
                    <th className="py-3 pr-3">Department / Doctor</th>
                    <th className="py-3 pr-3">Status</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredAppointments.map((appt) => (
                    <tr key={appt.id} className="align-top">
                      <td className="py-3.5 pr-3">
                        <p className="font-mono font-bold text-brand-900">
                          {appt.booking_ref}
                        </p>
                        <p className="mt-0.5 font-mono text-ink-700">
                          {appt.preferred_date} · {appt.preferred_time}
                        </p>
                      </td>
                      <td className="py-3.5 pr-3">
                        <p className="font-semibold text-ink-950">
                          {appt.patient_name}
                        </p>
                        <p className="font-mono text-ink-600">{appt.phone}</p>
                        {appt.reason && (
                          <p className="mt-1 max-w-xs text-[11px] text-ink-500">
                            {appt.reason}
                          </p>
                        )}
                      </td>
                      <td className="py-3.5 pr-3">
                        <p className="font-medium text-ink-900">
                          {appt.department_name}
                        </p>
                        <p className="text-ink-500">
                          {appt.doctor_name || "First Available"}
                        </p>
                      </td>
                      <td className="py-3.5 pr-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                            appt.status === "confirmed"
                              ? "bg-accent-50 text-accent-600"
                              : appt.status === "pending"
                                ? "bg-amber-50 text-amber-800"
                                : appt.status === "rejected" ||
                                    appt.status === "cancelled"
                                  ? "bg-red-50 text-red-700"
                                  : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {appt.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        <div className="inline-flex flex-wrap justify-end gap-1.5">
                          {appt.status !== "confirmed" && (
                            <button
                              type="button"
                              onClick={() =>
                                updateAppointmentStatus(appt.id, "confirmed")
                              }
                              className="inline-flex items-center gap-1 rounded-lg bg-accent-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-700"
                            >
                              <Check className="h-3 w-3" /> Confirm
                            </button>
                          )}
                          {appt.status !== "completed" && (
                            <button
                              type="button"
                              onClick={() =>
                                updateAppointmentStatus(appt.id, "completed")
                              }
                              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-ink-700 hover:bg-slate-50"
                            >
                              Complete
                            </button>
                          )}
                          {appt.status !== "rejected" && (
                            <button
                              type="button"
                              onClick={() =>
                                updateAppointmentStatus(appt.id, "rejected")
                              }
                              className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1.5 text-[11px] font-semibold text-red-700 hover:bg-red-100"
                            >
                              <X className="h-3 w-3" /> Reject
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredAppointments.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-8 text-center text-sm text-ink-500"
                      >
                        No appointments match this filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 3: SLOT MANAGEMENT                                           */}
        {/* ================================================================ */}
        {activeTab === "slots" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddSlotRule}
              className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-4 space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-ink-950">
                Add Slot / Block Specific Date
              </h2>
              <div>
                <label className="block text-xs font-semibold text-ink-700">
                  Specific Date (YYYY-MM-DD)
                </label>
                <input
                  type="date"
                  required
                  value={slotForm.specific_date}
                  onChange={(e) =>
                    setSlotForm({ ...slotForm, specific_date: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink-700">
                    24h Time (HH:MM)
                  </label>
                  <input
                    type="text"
                    required
                    value={slotForm.slot_time}
                    onChange={(e) =>
                      setSlotForm({ ...slotForm, slot_time: e.target.value })
                    }
                    placeholder="10:00"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-700">
                    Display Label
                  </label>
                  <input
                    type="text"
                    required
                    value={slotForm.slot_label}
                    onChange={(e) =>
                      setSlotForm({ ...slotForm, slot_label: e.target.value })
                    }
                    placeholder="10:00 AM"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink-700">
                    Max Bookings
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={slotForm.max_bookings}
                    onChange={(e) =>
                      setSlotForm({
                        ...slotForm,
                        max_bookings: Number(e.target.value),
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <label className="mt-5 flex items-center gap-2 text-xs font-semibold text-ink-800">
                  <input
                    type="checkbox"
                    checked={slotForm.is_blocked}
                    onChange={(e) =>
                      setSlotForm({ ...slotForm, is_blocked: e.target.checked })
                    }
                  />
                  Block this slot
                </label>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-700">
                  Reason (optional)
                </label>
                <input
                  type="text"
                  value={slotForm.block_reason}
                  onChange={(e) =>
                    setSlotForm({ ...slotForm, block_reason: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-900 py-2.5 text-xs font-semibold text-white hover:bg-brand-800"
              >
                <Plus className="h-4 w-4" /> Save Slot Rule
              </button>
            </form>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-8">
              <h2 className="font-display text-lg font-bold text-ink-950">
                Configured Slot Schedule ({data.slots.length})
              </h2>
              <div className="mt-4 max-h-[520px] space-y-2 overflow-y-auto pr-1">
                {data.slots.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-surface-ivory px-4 py-2.5 text-xs"
                  >
                    <div>
                      <span className="font-mono font-bold text-ink-950">
                        {slot.specific_date
                          ? slot.specific_date
                          : slot.day_of_week !== null
                            ? `Every ${DAY_NAMES[slot.day_of_week]}`
                            : "Global"}
                      </span>{" "}
                      · <span className="font-mono">{slot.slot_label}</span> ·
                      Cap: {slot.max_bookings}
                      {slot.block_reason && (
                        <span className="ml-2 text-ink-500">
                          ({slot.block_reason})
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSlotBlock(slot)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                          slot.is_blocked
                            ? "bg-red-100 text-red-800"
                            : "bg-accent-50 text-accent-600"
                        }`}
                      >
                        {slot.is_blocked ? "Blocked" : "Open"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteSlotRule(slot.id)}
                        aria-label="Delete slot rule"
                        className="rounded-lg p-1 text-ink-400 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 4: DOCTORS MANAGEMENT                                        */}
        {/* ================================================================ */}
        {activeTab === "doctors" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddDoctor}
              className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-5 space-y-3.5"
            >
              <h2 className="font-display text-lg font-bold text-ink-950">
                Add Verified Doctor
              </h2>
              <input
                type="text"
                required
                placeholder="Full Name (e.g., Dr. Kavitha Rao)"
                value={docForm.full_name}
                onChange={(e) =>
                  setDocForm({ ...docForm, full_name: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
              />
              <input
                type="text"
                required
                placeholder="Designation (e.g., Consultant General Physician)"
                value={docForm.designation}
                onChange={(e) =>
                  setDocForm({ ...docForm, designation: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
              />
              <input
                type="text"
                required
                placeholder="Qualifications (e.g., MBBS, MD Internal Medicine)"
                value={docForm.qualifications}
                onChange={(e) =>
                  setDocForm({ ...docForm, qualifications: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="KMC / MCI Reg No."
                  value={docForm.registration_number}
                  onChange={(e) =>
                    setDocForm({
                      ...docForm,
                      registration_number: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                />
                <input
                  type="number"
                  placeholder="Experience (yrs)"
                  value={docForm.experience_years}
                  onChange={(e) =>
                    setDocForm({ ...docForm, experience_years: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                />
              </div>
              <select
                value={docForm.department_slug}
                onChange={(e) =>
                  setDocForm({ ...docForm, department_slug: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
              >
                {data.departments.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                required
                placeholder="OPD Timings"
                value={docForm.consultation_timings}
                onChange={(e) =>
                  setDocForm({
                    ...docForm,
                    consultation_timings: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
              />
              <textarea
                rows={3}
                placeholder="Short verified clinical bio"
                value={docForm.bio}
                onChange={(e) =>
                  setDocForm({ ...docForm, bio: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-900 py-2.5 text-xs font-semibold text-white hover:bg-brand-800"
              >
                <Plus className="h-4 w-4" /> Publish Verified Doctor
              </button>
            </form>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-7">
              <h2 className="font-display text-lg font-bold text-ink-950">
                Registered Doctors ({data.doctors.length})
              </h2>
              <div className="mt-4 space-y-3">
                {data.doctors.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-surface-ivory p-4 text-xs"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-ink-950">
                        {doc.full_name}
                      </p>
                      <p className="text-brand-800 font-medium">
                        {doc.designation} · {doc.qualifications}
                      </p>
                      <p className="mt-1 text-ink-600">
                        Dept: {doc.department_slug} · {doc.consultation_timings}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleDoctorActive(doc)}
                        className={`rounded-lg px-2.5 py-1 font-semibold ${
                          doc.is_active
                            ? "bg-accent-50 text-accent-600"
                            : "bg-slate-200 text-ink-600"
                        }`}
                      >
                        {doc.is_active ? "Active" : "Hidden"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteDoctor(doc.id)}
                        className="rounded-lg p-1.5 text-ink-400 hover:bg-red-50 hover:text-red-700"
                        aria-label="Delete doctor"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
                {data.doctors.length === 0 && (
                  <p className="py-6 text-center text-sm text-ink-500">
                    No doctors published yet. Add verified consultants using the
                    form.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 5: DEPARTMENTS MANAGEMENT                                    */}
        {/* ================================================================ */}
        {activeTab === "departments" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-6 space-y-2.5">
              <h2 className="font-display text-lg font-bold text-ink-950">
                Specialities ({data.departments.length})
              </h2>
              {data.departments.map((dept) => (
                <div
                  key={dept.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-ivory px-4 py-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-ink-950">{dept.name}</p>
                    <p className="text-ink-500">/{dept.slug}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingDept(dept)}
                    className="rounded-lg bg-brand-900 px-3 py-1.5 font-semibold text-white hover:bg-brand-800"
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-6">
              {editingDept ? (
                <form onSubmit={handleSaveDepartment} className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-ink-950">
                      Edit {editingDept.short_name}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setEditingDept(null)}
                      className="text-xs text-ink-500 hover:text-ink-900"
                    >
                      Cancel
                    </button>
                  </div>
                  <input
                    type="text"
                    value={editingDept.name}
                    onChange={(e) =>
                      setEditingDept({ ...editingDept, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                  />
                  <textarea
                    rows={3}
                    value={editingDept.summary}
                    onChange={(e) =>
                      setEditingDept({ ...editingDept, summary: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                  />
                  <textarea
                    rows={4}
                    value={editingDept.introduction}
                    onChange={(e) =>
                      setEditingDept({
                        ...editingDept,
                        introduction: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={editingDept.seo_title}
                    onChange={(e) =>
                      setEditingDept({
                        ...editingDept,
                        seo_title: e.target.value,
                      })
                    }
                    placeholder="SEO Title"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                  />
                  <textarea
                    rows={2}
                    value={editingDept.seo_description}
                    onChange={(e) =>
                      setEditingDept({
                        ...editingDept,
                        seo_description: e.target.value,
                      })
                    }
                    placeholder="SEO Description"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                  />
                  <label className="flex items-center gap-2 text-xs font-semibold">
                    <input
                      type="checkbox"
                      checked={editingDept.is_active}
                      onChange={(e) =>
                        setEditingDept({
                          ...editingDept,
                          is_active: e.target.checked,
                        })
                      }
                    />
                    Visible on public website
                  </label>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-brand-900 py-2.5 text-xs font-semibold text-white hover:bg-brand-800"
                  >
                    Save Department Changes
                  </button>
                </form>
              ) : (
                <p className="py-12 text-center text-sm text-ink-500">
                  Select any department on the left to update its clinical
                  overview, SEO title, or visibility.
                </p>
              )}
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 6: ENQUIRIES                                                 */}
        {/* ================================================================ */}
        {activeTab === "enquiries" && (
          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-ink-950">
              Patient Enquiries ({data.enquiries.length})
            </h2>
            {data.enquiries.map((enq) => (
              <div
                key={enq.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-surface-ivory p-4 sm:flex-row"
              >
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-sm font-bold text-ink-950">
                      {enq.full_name}
                    </span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold capitalize text-brand-900 ring-1 ring-slate-200">
                      {enq.status.replace("_", " ")}
                    </span>
                  </div>
                  <p className="font-mono text-ink-600">
                    {enq.phone} {enq.email ? `· ${enq.email}` : ""}
                  </p>
                  <p className="font-semibold text-ink-800">{enq.subject}</p>
                  <p className="text-ink-600">{enq.message}</p>
                </div>
                <div className="flex shrink-0 items-start gap-2">
                  {enq.email && (
                    <a
                      href={`mailto:${enq.email}?subject=Re: ${encodeURIComponent(enq.subject)}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-ink-700"
                    >
                      <Mail className="h-3.5 w-3.5" /> Email
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => updateEnquiryStatus(enq.id, "in_progress")}
                    className="rounded-lg bg-amber-100 px-2.5 py-1.5 text-[11px] font-semibold text-amber-900"
                  >
                    In Progress
                  </button>
                  <button
                    type="button"
                    onClick={() => updateEnquiryStatus(enq.id, "resolved")}
                    className="rounded-lg bg-accent-600 px-2.5 py-1.5 text-[11px] font-semibold text-white"
                  >
                    Resolve
                  </button>
                </div>
              </div>
            ))}
            {data.enquiries.length === 0 && (
              <p className="py-8 text-center text-sm text-ink-500">
                No enquiries received yet.
              </p>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 7: HOSPITAL SETTINGS & VERIFIED GOOGLE REVIEWS               */}
        {/* ================================================================ */}
        {activeTab === "settings" && settingsDraft && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveSettings}
              className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-7 space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-ink-950">
                Hospital Identity, Contact &amp; Maps Settings
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-ink-700">
                    Hospital Name
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.hospital_name}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        hospital_name: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-ink-700">
                    Official Logo Image URL
                  </label>
                  <input
                    type="text"
                    placeholder="https://…/logo.png"
                    value={settingsDraft.logo_url || ""}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        logo_url: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-ink-700">
                    Reception Phone
                  </label>
                  <input
                    type="text"
                    placeholder="+91 XXXXX XXXXX"
                    value={settingsDraft.phone}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        phone: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-ink-700">
                    Trauma / Urgent Helpline
                  </label>
                  <input
                    type="text"
                    placeholder="+91 XXXXX XXXXX"
                    value={settingsDraft.emergency_phone}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        emergency_phone: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-ink-700">
                    WhatsApp Number (digits with 91)
                  </label>
                  <input
                    type="text"
                    placeholder="91XXXXXXXXXX"
                    value={settingsDraft.whatsapp_number}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        whatsapp_number: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-ink-700">
                    Official Email
                  </label>
                  <input
                    type="email"
                    value={settingsDraft.email}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        email: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-ink-700">
                  Full Street Address
                </label>
                <input
                  type="text"
                  value={settingsDraft.address}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      address: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-ink-700">
                  OPD Hours
                </label>
                <input
                  type="text"
                  value={settingsDraft.opd_hours}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      opd_hours: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-ink-700">
                  Top Announcement Banner (optional)
                </label>
                <input
                  type="text"
                  placeholder="Leave blank to hide announcement bar"
                  value={settingsDraft.announcement_bar || ""}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      announcement_bar: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-brand-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-800"
              >
                Save Website Settings
              </button>
            </form>

            {/* Verified Google Reviews Manager */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-5 space-y-5">
              <div>
                <h2 className="font-display text-lg font-bold text-ink-950">
                  Publish Verified Google Reviews
                </h2>
                <p className="mt-0.5 text-xs text-ink-500">
                  Only add authentic reviews copied directly from your Google
                  Business Profile.
                </p>
              </div>

              <form onSubmit={handleAddReview} className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Reviewer Name"
                    value={reviewForm.author_name}
                    onChange={(e) =>
                      setReviewForm({
                        ...reviewForm,
                        author_name: e.target.value,
                      })
                    }
                    className="col-span-2 rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                  <select
                    value={reviewForm.rating}
                    onChange={(e) =>
                      setReviewForm({
                        ...reviewForm,
                        rating: Number(e.target.value),
                      })
                    }
                    className="rounded-xl border border-slate-300 bg-white px-2 py-2 text-xs"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} ★
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="Verbatim verified Google review text…"
                  value={reviewForm.review_text}
                  onChange={(e) =>
                    setReviewForm({
                      ...reviewForm,
                      review_text: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-900 py-2 text-xs font-semibold text-white hover:bg-brand-800"
                >
                  <Star className="h-3.5 w-3.5" /> Add Verified Review
                </button>
              </form>

              <div className="space-y-2 border-t border-slate-100 pt-4">
                {data.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="flex items-start justify-between gap-2 rounded-xl border border-slate-200 bg-surface-ivory p-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-ink-900">
                        {rev.author_name} · {rev.rating}★
                      </p>
                      <p className="mt-0.5 text-ink-600">{rev.review_text}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteReview(rev.id)}
                      className="text-ink-400 hover:text-red-700"
                      aria-label="Delete review"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
