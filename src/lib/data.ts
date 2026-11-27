import {
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_SITE_SETTINGS,
  VERIFIED_DEPARTMENTS,
} from "@/lib/hospital-config";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type {
  Department,
  Doctor,
  GalleryItem,
  HealthPackage,
  SiteSettings,
  VerifiedReview,
} from "@/types/hospital";

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isSupabaseConfigured()) return DEFAULT_SITE_SETTINGS;

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return DEFAULT_SITE_SETTINGS;

    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) return DEFAULT_SITE_SETTINGS;

    return {
      ...DEFAULT_SITE_SETTINGS,
      ...data,
      phone: data.phone || DEFAULT_SITE_SETTINGS.phone,
      emergency_phone:
        data.emergency_phone || DEFAULT_SITE_SETTINGS.emergency_phone,
      whatsapp_number:
        data.whatsapp_number || DEFAULT_SITE_SETTINGS.whatsapp_number,
      email: data.email || DEFAULT_SITE_SETTINGS.email,
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getDepartments(): Promise<Department[]> {
  if (!isSupabaseConfigured()) return VERIFIED_DEPARTMENTS;

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return VERIFIED_DEPARTMENTS;

    const { data, error } = await supabase
      .from("departments")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return VERIFIED_DEPARTMENTS;

    return data.map((row) => ({
      ...row,
      treatments: Array.isArray(row.treatments) ? row.treatments : [],
      diagnostics: Array.isArray(row.diagnostics) ? row.diagnostics : [],
      conditions: Array.isArray(row.conditions) ? row.conditions : [],
      faqs: Array.isArray(row.faqs) ? row.faqs : [],
    })) as Department[];
  } catch {
    return VERIFIED_DEPARTMENTS;
  }
}

export async function getDepartmentBySlug(
  slug: string
): Promise<Department | null> {
  const departments = await getDepartments();
  return departments.find((d) => d.slug === slug) ?? null;
}

/**
 * Returns only verified, active doctors stored in Supabase.
 * Never fabricates doctor names or credentials.
 */
export async function getDoctors(departmentSlug?: string): Promise<Doctor[]> {
  if (!isSupabaseConfigured()) return [];

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return [];

    let query = supabase
      .from("doctors")
      .select("*")
      .eq("is_active", true)
      .order("is_featured", { ascending: false })
      .order("full_name", { ascending: true });

    if (departmentSlug) {
      query = query.eq("department_slug", departmentSlug);
    }

    const { data, error } = await query;
    if (error || !data) return [];
    return data as Doctor[];
  } catch {
    return [];
  }
}

export async function getDoctorBySlug(slug: string): Promise<Doctor | null> {
  if (!isSupabaseConfigured()) return null;

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from("doctors")
      .select("*")
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();

    if (error || !data) return null;
    return data as Doctor;
  } catch {
    return null;
  }
}

/**
 * Returns only verified and published reviews from Supabase.
 * Never fabricates testimonials.
 */
export async function getVerifiedReviews(): Promise<VerifiedReview[]> {
  if (!isSupabaseConfigured()) return [];

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("is_verified", true)
      .eq("is_published", true)
      .order("review_date", { ascending: false });

    if (error || !data) return [];
    return data as VerifiedReview[];
  } catch {
    return [];
  }
}

/**
 * Returns only verified, active health packages from Supabase.
 */
export async function getVerifiedHealthPackages(): Promise<HealthPackage[]> {
  if (!isSupabaseConfigured()) return [];

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("health_packages")
      .select("*")
      .eq("is_verified", true)
      .eq("is_active", true)
      .order("price_inr", { ascending: true });

    if (error || !data) return [];
    return data.map((pkg) => ({
      ...pkg,
      included_tests: Array.isArray(pkg.included_tests)
        ? pkg.included_tests
        : [],
    })) as HealthPackage[];
  } catch {
    return [];
  }
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  if (!isSupabaseConfigured()) return DEFAULT_GALLERY_ITEMS;

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return DEFAULT_GALLERY_ITEMS;

    const { data, error } = await supabase
      .from("gallery_items")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return DEFAULT_GALLERY_ITEMS;
    return data as GalleryItem[];
  } catch {
    return DEFAULT_GALLERY_ITEMS;
  }
}
