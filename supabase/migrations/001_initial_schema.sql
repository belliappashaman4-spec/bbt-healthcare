-- =============================================================================
-- BBT Healthcare, Hebbagodi — Initial Production Schema & Row Level Security
-- Target: Supabase PostgreSQL 15+ / 17+
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- -----------------------------------------------------------------------------
-- 1. Authorized Hospital Admin Users (linked to auth.users)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'reception')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_hospital_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
      AND is_active = TRUE
  );
$$;

DROP POLICY IF EXISTS "Admins can read admin_users" ON public.admin_users;
CREATE POLICY "Admins can read admin_users"
  ON public.admin_users FOR SELECT
  TO authenticated
  USING (public.is_hospital_admin() OR user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
      AND role = 'super_admin'
      AND is_active = TRUE
  );
$$;

DROP POLICY IF EXISTS "Super admins can manage admin_users" ON public.admin_users;
CREATE POLICY "Super admins can manage admin_users"
  ON public.admin_users FOR ALL
  TO authenticated
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());

-- -----------------------------------------------------------------------------
-- 2. Hospital Site Settings (Editable via Admin Dashboard)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  hospital_name TEXT NOT NULL DEFAULT 'BBT Healthcare',
  tagline TEXT NOT NULL DEFAULT 'Care. Compassion. Commitment. — Multispeciality Outpatient, Day Care & Surgical Consultation Centre',
  address TEXT NOT NULL DEFAULT 'Opp. GM Infinity, Near Kritan Asta Apartment, Thirupalya Main Rd, Neotown, Electronic City, Hebbagodi, Bengaluru, Karnataka 560100',
  locality TEXT NOT NULL DEFAULT 'Neotown, Electronic City, Hebbagodi',
  city TEXT NOT NULL DEFAULT 'Bengaluru',
  state TEXT NOT NULL DEFAULT 'Karnataka',
  postal_code TEXT NOT NULL DEFAULT '560100',
  phone TEXT NOT NULL DEFAULT '+91 91802 84229',
  emergency_phone TEXT NOT NULL DEFAULT '+91 77952 08640',
  whatsapp_number TEXT NOT NULL DEFAULT '919180284229',
  email TEXT NOT NULL DEFAULT 'bbt.healthcare@gmail.com',
  opd_hours TEXT NOT NULL DEFAULT 'Mon – Sat: 9:00 AM – 9:00 PM | Sun: By Prior Appointment',
  daycare_hours TEXT NOT NULL DEFAULT 'Day Care & Acute Stabilisation: Please call reception to confirm immediate bed availability',
  emergency_note TEXT NOT NULL DEFAULT 'For life-threatening emergencies, call 108 or proceed immediately to the nearest 24/7 emergency casualty. Call BBT Healthcare directly at +91 91802 84229 or +91 77952 08640 for trauma stabilisation and urgent triage.',
  google_profile_url TEXT NOT NULL DEFAULT 'https://share.google/aMSBo0q7sZPv0z0kC',
  google_maps_embed_url TEXT NOT NULL DEFAULT 'https://www.google.com/maps?q=Opp+GM+Infinity+Thirupalya+Main+Rd+Neotown+Electronic+City+Hebbagodi+Karnataka+560100&output=embed',
  google_maps_directions_url TEXT NOT NULL DEFAULT 'https://www.google.com/maps/search/?api=1&query=BBT+Healthcare+Opp+GM+Infinity+Thirupalya+Main+Rd+Neotown+Electronic+City+Hebbagodi+Karnataka+560100',
  logo_url TEXT DEFAULT '/images/bbt-logo.png',
  announcement_bar TEXT DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read site_settings" ON public.site_settings;
CREATE POLICY "Public can read site_settings"
  ON public.site_settings FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admins can update site_settings" ON public.site_settings;
CREATE POLICY "Admins can update site_settings"
  ON public.site_settings FOR ALL
  TO authenticated
  USING (public.is_hospital_admin())
  WITH CHECK (public.is_hospital_admin());

-- -----------------------------------------------------------------------------
-- 3. Verified Specialities / Departments
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Clinical Speciality' CHECK (category IN ('Primary & Internal Medicine', 'Surgical & Robotic', 'Women & Child Care', 'Specialty Medicine')),
  icon_name TEXT NOT NULL DEFAULT 'Stethoscope',
  summary TEXT NOT NULL,
  introduction TEXT NOT NULL,
  treatments JSONB NOT NULL DEFAULT '[]'::jsonb,
  diagnostics JSONB NOT NULL DEFAULT '[]'::jsonb,
  conditions JSONB NOT NULL DEFAULT '[]'::jsonb,
  faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
  seo_title TEXT NOT NULL,
  seo_description TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 10,
  is_featured BOOLEAN NOT NULL DEFAULT TRUE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read active departments" ON public.departments;
CREATE POLICY "Public can read active departments"
  ON public.departments FOR SELECT
  TO anon, authenticated
  USING (is_active = TRUE OR public.is_hospital_admin());

DROP POLICY IF EXISTS "Admins can manage departments" ON public.departments;
CREATE POLICY "Admins can manage departments"
  ON public.departments FOR ALL
  TO authenticated
  USING (public.is_hospital_admin())
  WITH CHECK (public.is_hospital_admin());

-- -----------------------------------------------------------------------------
-- 4. Verified Doctors (Populated by Hospital Staff in Admin Dashboard)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.doctors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  designation TEXT NOT NULL,
  qualifications TEXT NOT NULL,
  registration_number TEXT DEFAULT '',
  department_slug TEXT NOT NULL REFERENCES public.departments(slug) ON UPDATE CASCADE,
  experience_years INTEGER CHECK (experience_years >= 0 AND experience_years <= 70),
  languages TEXT[] NOT NULL DEFAULT ARRAY['English', 'Kannada', 'Hindi'],
  consultation_timings TEXT NOT NULL DEFAULT 'By Appointment',
  bio TEXT NOT NULL DEFAULT '',
  photo_url TEXT DEFAULT '',
  is_featured BOOLEAN NOT NULL DEFAULT TRUE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_doctors_department_slug ON public.doctors(department_slug);

ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read active doctors" ON public.doctors;
CREATE POLICY "Public can read active doctors"
  ON public.doctors FOR SELECT
  TO anon, authenticated
  USING (is_active = TRUE OR public.is_hospital_admin());

DROP POLICY IF EXISTS "Admins can manage doctors" ON public.doctors;
CREATE POLICY "Admins can manage doctors"
  ON public.doctors FOR ALL
  TO authenticated
  USING (public.is_hospital_admin())
  WITH CHECK (public.is_hospital_admin());

-- -----------------------------------------------------------------------------
-- 5. Appointment Slot Configuration & Blocking
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.appointment_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week SMALLINT CHECK (day_of_week >= 0 AND day_of_week <= 6),
  specific_date DATE,
  department_slug TEXT REFERENCES public.departments(slug) ON DELETE CASCADE,
  doctor_id UUID REFERENCES public.doctors(id) ON DELETE CASCADE,
  slot_time TEXT NOT NULL,
  slot_label TEXT NOT NULL,
  max_bookings INTEGER NOT NULL DEFAULT 2 CHECK (max_bookings >= 0 AND max_bookings <= 20),
  is_blocked BOOLEAN NOT NULL DEFAULT FALSE,
  block_reason TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_slots_date ON public.appointment_slots(specific_date);
CREATE INDEX IF NOT EXISTS idx_slots_dow ON public.appointment_slots(day_of_week);

ALTER TABLE public.appointment_slots ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read appointment_slots" ON public.appointment_slots;
CREATE POLICY "Public can read appointment_slots"
  ON public.appointment_slots FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admins can manage appointment_slots" ON public.appointment_slots;
CREATE POLICY "Admins can manage appointment_slots"
  ON public.appointment_slots FOR ALL
  TO authenticated
  USING (public.is_hospital_admin())
  WITH CHECK (public.is_hospital_admin());

-- -----------------------------------------------------------------------------
-- 6. Patient Appointments (PRIVATE — ZERO Public Read Access)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_ref TEXT NOT NULL UNIQUE,
  patient_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT DEFAULT '',
  department_slug TEXT NOT NULL,
  department_name TEXT NOT NULL,
  doctor_id UUID REFERENCES public.doctors(id) ON DELETE SET NULL,
  doctor_name TEXT DEFAULT 'First Available Specialist',
  preferred_date DATE NOT NULL,
  preferred_time TEXT NOT NULL,
  reason TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'rejected', 'completed', 'cancelled')),
  staff_notes TEXT DEFAULT '',
  notification_email_sent BOOLEAN NOT NULL DEFAULT FALSE,
  notification_whatsapp_sent BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_appointments_date_time ON public.appointments(preferred_date, preferred_time);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON public.appointments(status);
CREATE INDEX IF NOT EXISTS idx_appointments_department ON public.appointments(department_slug);

-- Database-level duplicate active booking prevention (same phone + date + time)
CREATE UNIQUE INDEX IF NOT EXISTS idx_appointments_no_duplicate_active
  ON public.appointments(phone, preferred_date, preferred_time)
  WHERE status IN ('pending', 'confirmed');

ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

-- Public/anon users CANNOT read, update, or delete appointments.
-- Inserts are handled server-side through validated Next.js API routes using service_role.
DROP POLICY IF EXISTS "Admins can view appointments" ON public.appointments;
CREATE POLICY "Admins can view appointments"
  ON public.appointments FOR SELECT
  TO authenticated
  USING (public.is_hospital_admin());

DROP POLICY IF EXISTS "Admins can manage appointments" ON public.appointments;
CREATE POLICY "Admins can manage appointments"
  ON public.appointments FOR ALL
  TO authenticated
  USING (public.is_hospital_admin())
  WITH CHECK (public.is_hospital_admin());

-- -----------------------------------------------------------------------------
-- 7. Contact Enquiries (PRIVATE — ZERO Public Read Access)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT DEFAULT '',
  subject TEXT NOT NULL DEFAULT 'General Enquiry',
  message TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'contact_page',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'resolved')),
  staff_notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries(status);

ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can view and manage enquiries" ON public.enquiries;
CREATE POLICY "Admins can view and manage enquiries"
  ON public.enquiries FOR ALL
  TO authenticated
  USING (public.is_hospital_admin())
  WITH CHECK (public.is_hospital_admin());

-- -----------------------------------------------------------------------------
-- 8. Verified Patient Reviews (Only Verified Published Reviews Shown)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL,
  rating SMALLINT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT NOT NULL,
  review_date DATE,
  source TEXT NOT NULL DEFAULT 'Google Business Profile',
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read verified published reviews" ON public.reviews;
CREATE POLICY "Public can read verified published reviews"
  ON public.reviews FOR SELECT
  TO anon, authenticated
  USING ((is_verified = TRUE AND is_published = TRUE) OR public.is_hospital_admin());

DROP POLICY IF EXISTS "Admins can manage reviews" ON public.reviews;
CREATE POLICY "Admins can manage reviews"
  ON public.reviews FOR ALL
  TO authenticated
  USING (public.is_hospital_admin())
  WITH CHECK (public.is_hospital_admin());

-- -----------------------------------------------------------------------------
-- 9. Verified Health Packages (Published Only Once Verified by Staff)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.health_packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  price_inr INTEGER CHECK (price_inr >= 0),
  parameters_count INTEGER CHECK (parameters_count >= 1),
  included_tests JSONB NOT NULL DEFAULT '[]'::jsonb,
  fasting_required BOOLEAN NOT NULL DEFAULT FALSE,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.health_packages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read verified active health_packages" ON public.health_packages;
CREATE POLICY "Public can read verified active health_packages"
  ON public.health_packages FOR SELECT
  TO anon, authenticated
  USING ((is_verified = TRUE AND is_active = TRUE) OR public.is_hospital_admin());

DROP POLICY IF EXISTS "Admins can manage health_packages" ON public.health_packages;
CREATE POLICY "Admins can manage health_packages"
  ON public.health_packages FOR ALL
  TO authenticated
  USING (public.is_hospital_admin())
  WITH CHECK (public.is_hospital_admin());

-- -----------------------------------------------------------------------------
-- 10. Hospital Gallery Items
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.gallery_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Infrastructure',
  caption TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 10,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read active gallery_items" ON public.gallery_items;
CREATE POLICY "Public can read active gallery_items"
  ON public.gallery_items FOR SELECT
  TO anon, authenticated
  USING (is_active = TRUE OR public.is_hospital_admin());

DROP POLICY IF EXISTS "Admins can manage gallery_items" ON public.gallery_items;
CREATE POLICY "Admins can manage gallery_items"
  ON public.gallery_items FOR ALL
  TO authenticated
  USING (public.is_hospital_admin())
  WITH CHECK (public.is_hospital_admin());

-- -----------------------------------------------------------------------------
-- Updated_at Trigger Helper
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY['site_settings', 'departments', 'doctors', 'appointments', 'enquiries', 'health_packages']
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS trg_%s_updated_at ON public.%s;', tbl, tbl);
    EXECUTE format(
      'CREATE TRIGGER trg_%s_updated_at BEFORE UPDATE ON public.%s FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();',
      tbl, tbl
    );
  END LOOP;
END;
$$;

-- -----------------------------------------------------------------------------
-- 10. Explicit Table & Schema Privileges (RLS still strictly enforces access)
-- -----------------------------------------------------------------------------
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;

GRANT SELECT ON public.site_settings, public.departments, public.doctors, public.appointment_slots, public.reviews, public.health_packages TO anon;

GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO service_role;
