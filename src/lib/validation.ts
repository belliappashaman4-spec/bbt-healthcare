import { z } from "zod";

const phoneRegex = /^[+]?[0-9\s\-()]{10,16}$/;

export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  return phone.trim();
}

export const appointmentSchema = z.object({
  patient_name: z
    .string()
    .trim()
    .min(2, "Please enter the patient's full name (at least 2 characters).")
    .max(100, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid 10-digit mobile number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .or(z.literal(""))
    .optional()
    .default(""),
  department_slug: z
    .string()
    .trim()
    .min(2, "Please select a department."),
  doctor_id: z.string().uuid().nullable().optional(),
  preferred_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid appointment date."),
  preferred_time: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "Please select an available time slot."),
  reason: z
    .string()
    .trim()
    .max(400, "Please keep the reason concise (under 400 characters).")
    .optional()
    .default(""),
  // Honeypot anti-spam field — must remain empty
  website_url: z.string().max(0).optional().default(""),
});

export const enquirySchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid phone number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .or(z.literal(""))
    .optional()
    .default(""),
  subject: z
    .string()
    .trim()
    .min(2, "Please enter a subject.")
    .max(120, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief message (at least 10 characters).")
    .max(1000, "Message must be under 1,000 characters."),
  source: z.string().trim().max(40).optional().default("contact_page"),
  website_url: z.string().max(0).optional().default(""),
});

export const doctorMutationSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens.")
    .optional(),
  designation: z.string().trim().min(2).max(120),
  qualifications: z.string().trim().min(2).max(180),
  registration_number: z.string().trim().max(80).optional().default(""),
  department_slug: z.string().trim().min(2).max(100),
  experience_years: z.coerce.number().int().min(0).max(70).nullable().optional(),
  languages: z.array(z.string().trim().min(1)).default(["English", "Kannada", "Hindi"]),
  consultation_timings: z.string().trim().min(2).max(160),
  bio: z.string().trim().max(1200).optional().default(""),
  photo_url: z.string().trim().max(400).optional().default(""),
  is_featured: z.boolean().optional().default(true),
  is_active: z.boolean().optional().default(true),
});

export const departmentMutationSchema = z.object({
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens."),
  name: z.string().trim().min(2).max(140),
  short_name: z.string().trim().min(2).max(80),
  category: z.enum([
    "Primary & Internal Medicine",
    "Surgical & Robotic",
    "Women & Child Care",
    "Specialty Medicine",
  ]),
  icon_name: z.string().trim().min(2).max(50).default("Stethoscope"),
  summary: z.string().trim().min(10).max(400),
  introduction: z.string().trim().min(20).max(2000),
  treatments: z.array(z.string().trim().min(1)).default([]),
  diagnostics: z.array(z.string().trim().min(1)).default([]),
  conditions: z.array(z.string().trim().min(1)).default([]),
  faqs: z
    .array(
      z.object({
        question: z.string().trim().min(5),
        answer: z.string().trim().min(5),
      })
    )
    .default([]),
  seo_title: z.string().trim().min(5).max(140),
  seo_description: z.string().trim().min(20).max(320),
  display_order: z.coerce.number().int().min(1).max(100).default(10),
  is_featured: z.boolean().default(true),
  is_active: z.boolean().default(true),
});

export const siteSettingsSchema = z.object({
  hospital_name: z.string().trim().min(2).max(120),
  tagline: z.string().trim().min(5).max(240),
  address: z.string().trim().min(5).max(300),
  locality: z.string().trim().min(2).max(80),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
  postal_code: z.string().trim().min(4).max(16),
  phone: z.string().trim().max(40).optional().default(""),
  emergency_phone: z.string().trim().max(40).optional().default(""),
  whatsapp_number: z.string().trim().max(30).optional().default(""),
  email: z.string().trim().email().or(z.literal("")).optional().default(""),
  opd_hours: z.string().trim().min(4).max(240),
  daycare_hours: z.string().trim().min(4).max(240),
  emergency_note: z.string().trim().min(10).max(500),
  google_profile_url: z.string().trim().url().or(z.literal("")).optional().default(""),
  google_maps_embed_url: z.string().trim().url().or(z.literal("")).optional().default(""),
  google_maps_directions_url: z.string().trim().url().or(z.literal("")).optional().default(""),
  logo_url: z.string().trim().max(400).optional().default(""),
  announcement_bar: z.string().trim().max(240).optional().default(""),
});

export const reviewMutationSchema = z.object({
  author_name: z.string().trim().min(2).max(100),
  rating: z.coerce.number().int().min(1).max(5),
  review_text: z.string().trim().min(10).max(1000),
  review_date: z.string().optional().nullable(),
  source: z.string().trim().max(80).default("Google Business Profile"),
  is_verified: z.boolean().default(true),
  is_published: z.boolean().default(true),
});

export const slotMutationSchema = z.object({
  day_of_week: z.coerce.number().int().min(0).max(6).nullable().optional(),
  specific_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
  department_slug: z.string().trim().nullable().optional(),
  doctor_id: z.string().uuid().nullable().optional(),
  slot_time: z.string().regex(/^\d{2}:\d{2}$/),
  slot_label: z.string().trim().min(3).max(20),
  max_bookings: z.coerce.number().int().min(0).max(20).default(3),
  is_blocked: z.boolean().default(false),
  block_reason: z.string().trim().max(180).optional().default(""),
});

/**
 * Lightweight per-instance sliding window rate limiter for public form protection.
 */
const rateBucket = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  key: string,
  maxRequests = 8,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = rateBucket.get(key);

  if (!entry || now > entry.resetAt) {
    rateBucket.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (entry.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((entry.resetAt - now) / 1000),
    };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
