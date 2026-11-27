export interface DepartmentFAQ {
  question: string;
  answer: string;
}

export interface Department {
  id: string;
  slug: string;
  name: string;
  short_name: string;
  category:
    | "Primary & Internal Medicine"
    | "Surgical & Robotic"
    | "Women & Child Care"
    | "Specialty Medicine";
  icon_name: string;
  summary: string;
  introduction: string;
  treatments: string[];
  diagnostics: string[];
  conditions: string[];
  faqs: DepartmentFAQ[];
  seo_title: string;
  seo_description: string;
  display_order: number;
  is_featured: boolean;
  is_active: boolean;
}

export interface Doctor {
  id: string;
  slug: string;
  full_name: string;
  designation: string;
  qualifications: string;
  registration_number?: string;
  department_slug: string;
  experience_years?: number | null;
  languages: string[];
  consultation_timings: string;
  bio: string;
  photo_url?: string;
  is_featured: boolean;
  is_active: boolean;
}

export interface FacilityItem {
  id: string;
  name: string;
  category:
    | "Emergency & Acute Care"
    | "Day Care & Monitoring"
    | "Diagnostics & Support"
    | "Clinical Procedures";
  summary: string;
  details: string[];
  icon_name: string;
  image?: string;
}

export interface SiteSettings {
  hospital_name: string;
  tagline: string;
  address: string;
  locality: string;
  city: string;
  state: string;
  postal_code: string;
  phone: string;
  emergency_phone: string;
  whatsapp_number: string;
  email: string;
  opd_hours: string;
  daycare_hours: string;
  emergency_note: string;
  google_profile_url: string;
  google_maps_embed_url: string;
  google_maps_directions_url: string;
  logo_url?: string;
  announcement_bar?: string;
}

export interface AppointmentSlot {
  id?: string;
  slot_time: string;
  slot_label: string;
  max_bookings: number;
  booked_count: number;
  available: boolean;
  is_blocked: boolean;
  block_reason?: string;
}

export interface AppointmentRecord {
  id: string;
  booking_ref: string;
  patient_name: string;
  phone: string;
  email: string;
  department_slug: string;
  department_name: string;
  doctor_id?: string | null;
  doctor_name?: string | null;
  preferred_date: string;
  preferred_time: string;
  reason: string;
  status: "pending" | "confirmed" | "rejected" | "completed" | "cancelled";
  staff_notes?: string;
  notification_email_sent: boolean;
  notification_whatsapp_sent: boolean;
  created_at: string;
  updated_at?: string;
}

export interface EnquiryRecord {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  source: string;
  status: "new" | "in_progress" | "resolved";
  staff_notes?: string;
  created_at: string;
}

export interface VerifiedReview {
  id: string;
  author_name: string;
  rating: number;
  review_text: string;
  review_date?: string | null;
  source: string;
  is_verified: boolean;
  is_published: boolean;
}

export interface HealthPackage {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  price_inr?: number | null;
  parameters_count?: number | null;
  included_tests: string[];
  fasting_required: boolean;
  is_verified: boolean;
  is_active: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image_url: string;
  display_order: number;
  is_active: boolean;
}
