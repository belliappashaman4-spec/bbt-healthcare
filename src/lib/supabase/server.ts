import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-project-ref")
  );
}

export function isServiceRoleConfigured(): boolean {
  return Boolean(
    isSupabaseConfigured() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY &&
      !process.env.SUPABASE_SERVICE_ROLE_KEY.includes("your-supabase")
  );
}

/**
 * Cookie-aware Supabase client for Server Components, Route Handlers & Admin Auth.
 */
export async function createSupabaseServerClient() {
  if (!isSupabaseConfigured()) return null;

  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(
          cookiesToSet: { name: string; value: string; options: CookieOptions }[]
        ) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Ignored when called from a Server Component render pass
          }
        },
      },
    }
  );
}

/**
 * Privileged Service-Role client (server-only) used strictly after server-side
 * Zod validation, spam checks, or verified admin authorization.
 */
export function createSupabaseServiceClient() {
  if (!isServiceRoleConfigured()) return null;

  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

/**
 * Verifies the active Supabase session belongs to an authorized row in public.admin_users.
 */
export async function requireHospitalAdmin() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      authorized: false as const,
      reason: "supabase_unconfigured" as const,
      user: null,
      adminProfile: null,
    };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      authorized: false as const,
      reason: "unauthenticated" as const,
      user: null,
      adminProfile: null,
    };
  }

  const service = createSupabaseServiceClient();
  let adminProfile = null;

  if (service) {
    const { data } = await service
      .from("admin_users")
      .select("user_id, email, full_name, role, is_active")
      .eq("user_id", user.id)
      .eq("is_active", true)
      .maybeSingle();
    adminProfile = data;
  }

  // Fallback to authenticated user's own session (RLS allows user_id = auth.uid())
  if (!adminProfile) {
    const { data } = await supabase
      .from("admin_users")
      .select("user_id, email, full_name, role, is_active")
      .eq("user_id", user.id)
      .eq("is_active", true)
      .maybeSingle();
    adminProfile = data;
  }

  if (!adminProfile) {
    return {
      authorized: false as const,
      reason: "forbidden" as const,
      user,
      adminProfile: null,
    };
  }

  return {
    authorized: true as const,
    reason: null,
    user,
    adminProfile,
  };
}
