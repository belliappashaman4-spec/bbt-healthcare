"use client";

import { AlertCircle, Loader2, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { HospitalLogo } from "@/components/HospitalLogo";
import {
  createSupabaseBrowserClient,
  isClientSupabaseConfigured,
} from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const configured = isClientSupabaseConfigured();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError(
        "Supabase credentials are not configured yet. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local."
      );
      return;
    }

    setLoading(true);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to reach authentication server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-surface-ivory px-4 py-14">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <div className="flex flex-col items-center text-center">
          <HospitalLogo />
          <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-900">
            <Lock className="h-3.5 w-3.5" />
            Authorized Staff Portal
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold text-ink-950">
            Hospital Admin Sign In
          </h1>
          <p className="mt-1 text-xs text-ink-500">
            Manage appointments, slots, doctors, departments, enquiries &amp;
            hospital settings.
          </p>
        </div>

        {!configured && (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
            <p className="font-semibold">Supabase Backend Setup Required</p>
            <ol className="mt-2 list-decimal space-y-1 pl-4">
              <li>
                Create a Supabase project and run{" "}
                <code>supabase/migrations/001_initial_schema.sql</code> and{" "}
                <code>supabase/seed.sql</code>.
              </li>
              <li>
                Create a staff user in Supabase Auth and insert their{" "}
                <code>user_id</code> into <code>public.admin_users</code>.
              </li>
              <li>
                Add your keys to <code>.env.local</code> (see{" "}
                <code>.env.example</code>) and restart the server.
              </li>
            </ol>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin_email"
              className="block text-xs font-semibold uppercase tracking-wide text-ink-700"
            >
              Staff Email
            </label>
            <input
              id="admin_email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@bbthealthcare.com"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
            />
          </div>

          <div>
            <label
              htmlFor="admin_password"
              className="block text-xs font-semibold uppercase tracking-wide text-ink-700"
            >
              Password
            </label>
            <input
              id="admin_password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-ink-950 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !configured}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 py-3 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-55"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing In…
              </>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4" />
                Sign In to Dashboard
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs font-medium text-ink-500 hover:text-brand-900"
          >
            ← Return to Public Hospital Website
          </Link>
        </div>
      </div>
    </section>
  );
}
