# BBT Healthcare, Hebbagodi — Production Hospital Website

A complete, production-ready multispeciality hospital website for **BBT Healthcare, Hebbagodi, Bengaluru**, built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Supabase PostgreSQL (with Row Level Security)**.

---

## Verified Scope & Pages Included

- **Homepage (`/`)**: Architectural hero, Book Appointment & Trauma/Urgent Care CTAs, About BBT Healthcare, all 10 verified Specialities, all 13 verified Facilities & Procedures, Verified Doctors panel, Why Choose Us, Verified Reviews / Google Business Profile link, Google Maps integration, FAQs, and full footer.
- **About Us (`/about`)**: Overview, Mission, Vision, Patient Care Philosophy, Infrastructure, Clinical Transparency standard.
- **Specialities Directory (`/specialities`) & 10 Individual SEO Department Pages (`/specialities/[slug]`)**:
  1. General Physician & Family Medicine (`/specialities/general-physician`)
  2. Pediatrics & Child Care (`/specialities/pediatrics`)
  3. General, Laparoscopic & Robotic Surgery (`/specialities/general-laparoscopic-robotic-surgery`)
  4. Gynecology & Obstetrics (`/specialities/gynecology-obstetrics`)
  5. Plastic & Reconstructive Surgery (`/specialities/plastic-surgery`)
  6. Orthopedics & Musculoskeletal Care (`/specialities/orthopedics`)
  7. Internal Medicine (`/specialities/internal-medicine`)
  8. Cardiology & Heart Care (`/specialities/cardiology`)
  9. ENT Surgery (`/specialities/ent-surgery`)
  10. Urology & Robotic Kidney Transplant (`/specialities/urology-robotic-kidney-transplant`)
- **Advanced Facilities (`/facilities`)**: Trauma Care, Minor OT Cases, Premium Day Care Facility, Tertiary Care Monitoring in Day Care, Premium OPD Experience, Blood Investigation Facility, 12-Lead ECG, In-House Pharmacy, Nursing Services, Oxygen Therapy, Nebulization with Oxygen Therapy, Gastric Lavage, and Foley's Catheterization.
- **Appointment Booking (`/appointments`)**: Live slot availability API (`/api/slots`), Zod validation, honeypot + rate-limit spam protection, database-level duplicate active booking prevention, booking reference generation (`BBT-YYYYMMDD-XXXX`), print summary, WhatsApp reference share, and optional Resend Email + Meta WhatsApp Cloud API confirmations.
- **Doctors (`/doctors` & `/doctors/[slug]`)**: Dynamically displays verified doctors managed via Admin Dashboard with `Physician` JSON-LD (zero fabricated doctors).
- **Contact Us (`/contact`)**: Address, click-to-call numbers, Trauma vs Routine distinction, WhatsApp enquiry, Google Maps embed & directions, and validated Contact Enquiry Form (`/api/enquiries`).
- **Patient Information (`/patient-information`)**, **Health Packages (`/health-packages` — verified only)**, **Gallery (`/gallery`)**, **FAQs (`/faqs`)**, **Privacy Policy (`/privacy-policy`)**, **Terms & Conditions (`/terms-and-conditions`)**, **Medical Disclaimer (`/medical-disclaimer`)**, and custom **404 Page**.
- **Protected Staff Admin Dashboard (`/admin/login` & `/admin`)**: Supabase Auth + `admin_users` RLS check, Appointments approval/rejection, Slot scheduling & date blocking, Doctors CRUD, Departments CMS, Enquiries management, Hospital Settings & Logo URL editor, and Verified Google Reviews publishing.

---

## 1. Local Setup

```bash
npm install
cp .env.example .env.local
# Edit .env.local with your Supabase keys and verified hospital phone/WhatsApp/address
npm run dev
```

---

## 2. Supabase Database & Admin Authentication Setup

1. Create a Supabase project (recommended region: **Mumbai `ap-south-1`** for Bengaluru latency).
2. Open **Supabase Dashboard → SQL Editor** and execute:
   - `supabase/migrations/001_initial_schema.sql` (creates all 10 tables, indexes, duplicate-booking unique index, triggers, and strict Row Level Security policies).
   - `supabase/seed.sql` (seeds hospital settings, all 10 verified specialities, default Mon–Sat OPD slots, and gallery items — with zero fabricated doctors, reviews, or health packages).
3. Create your first Staff Admin account:
   - Go to **Authentication → Users → Add User** and create an email/password account (e.g., `admin@bbthealthcare.com`).
   - Copy the new user's UUID and run in **SQL Editor**:
     ```sql
     INSERT INTO public.admin_users (user_id, email, full_name, role)
     VALUES ('<PASTE-USER-UUID>', 'admin@bbthealthcare.com', 'BBT Hospital Admin', 'super_admin');
     ```
4. Copy your keys from **Project Settings → API** into `.env.local` (and Vercel):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` *(server-side only — never expose to browser)*
5. Sign in at `/admin/login` and open **Settings & Reviews** to enter your verified hospital phone number, emergency/trauma helpline, WhatsApp number, official logo URL, exact street address, and real doctor roster.

---

## 3. Google Sheets & Google Calendar Live Sync (`bbt.healthcare@gmail.com`)

Every online appointment and Admin Dashboard status update (`confirmed`, `rejected`, `completed`, `cancelled`) automatically syncs to **Google Sheets** and **Google Calendar** under `bbt.healthcare@gmail.com`.

### Option A — 2-Minute Free Setup via Google Apps Script (Recommended)
1. Sign into Google as **`bbt.healthcare@gmail.com`**.
2. Create a new Google Sheet named **BBT Healthcare Appointments**.
3. Open **Extensions → Apps Script**, replace `Code.gs` with the full contents of [`google/apps-script-sync.gs`](./google/apps-script-sync.gs), and click **Save**.
4. Click **Deploy → New deployment → Web app**:
   - **Execute as:** Me (`bbt.healthcare@gmail.com`)
   - **Who has access:** Anyone
5. Approve the Google Sheets & Calendar permissions prompt and copy the generated **Web app URL** (`https://script.google.com/macros/s/.../exec`).
6. Set `GOOGLE_APPS_SCRIPT_WEBHOOK_URL=<your-web-app-url>` in `.env.local` (and Vercel Environment Variables) and restart/redeploy.
7. *(If using Supabase too)* Run [`supabase/migrations/002_google_sync_columns.sql`](./supabase/migrations/002_google_sync_columns.sql) in Supabase SQL Editor. You can also bulk-sync existing records anytime from **Admin Dashboard → Overview → Sync All to Google Sheet & Calendar**.

### Option B — Enterprise Google Cloud Service Account (Alternative)
1. Enable **Google Sheets API** and **Google Calendar API** in Google Cloud Console and create a Service Account JSON key.
2. Share the Google Sheet and `bbt.healthcare@gmail.com`'s Google Calendar (with *Make changes to events*) with the Service Account email.
3. Set `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`, `GOOGLE_SHEETS_SPREADSHEET_ID`, and `GOOGLE_CALENDAR_ID=bbt.healthcare@gmail.com` in your environment variables.

---

## 4. Environment Variables Reference

See [`.env.example`](./.env.example) for the complete list:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical domain for SEO tags, sitemap & Open Graph |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server-only key for validated appointment/enquiry inserts & admin APIs |
| `NEXT_PUBLIC_HOSPITAL_PHONE` | Recommended | Default reception phone (also editable in Admin Settings) |
| `NEXT_PUBLIC_EMERGENCY_PHONE` | Recommended | Trauma / urgent care helpline |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Recommended | Digits with country code, e.g., `91XXXXXXXXXX` |
| `NEXT_PUBLIC_HOSPITAL_EMAIL` | Recommended | Hospital contact email |
| `NEXT_PUBLIC_HOSPITAL_ADDRESS` | Recommended | Verified Hebbagodi street address |
| `RESEND_API_KEY` | Optional | Enables automated patient & admin booking emails via Resend |
| `EMAIL_FROM` | Optional | Verified sender address in Resend |
| `ADMIN_NOTIFICATION_EMAIL` | Optional | Hospital desk inbox notified on new bookings/enquiries |
| `WHATSAPP_CLOUD_API_TOKEN` | Optional | Meta WhatsApp Business Cloud API token for automated templates |
| `WHATSAPP_PHONE_NUMBER_ID` | Optional | Meta WhatsApp Business phone number ID |
| `WHATSAPP_CONFIRMATION_TEMPLATE_NAME` | Optional | Approved Meta template name (`appointment_confirmation`) |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | Optional | Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Optional | Google Search Console HTML meta verification token |

---

## 4. Production Deployment on Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Add all environment variables from `.env.example` under **Project Settings → Environment Variables**.
4. Connect your custom domain under **Domains** (Vercel provisions automatic HTTPS/SSL certificates).
5. Trigger a production deploy and verify:
   - `https://yourdomain.com/sitemap.xml`
   - `https://yourdomain.com/robots.txt`
   - Live appointment submission on `/appointments`
   - Admin login and booking approval on `/admin`

---

## 5. Google Search Console Setup

1. Open [Google Search Console](https://search.google.com/search-console) and add your production domain property.
2. Choose **HTML tag** verification, copy the `content` token, and set `NEXT_PUBLIC_GSC_VERIFICATION=<token>` in Vercel, then redeploy.
3. Click **Verify** in Google Search Console.
4. Go to **Sitemaps**, submit `https://yourdomain.com/sitemap.xml`, and verify all department pages are indexed.
5. Link your Google Business Profile (`https://share.google/aMSBo0q7sZPv0z0kC`) to your live website URL and verify Name–Address–Phone (NAP) consistency across both.

---

## 6. Google Analytics 4 (GA4) Setup

1. Create a GA4 property at [Google Analytics](https://analytics.google.com/) and create a **Web Data Stream** for your production domain.
2. Copy the Measurement ID (`G-XXXXXXXXXX`) and set `NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX` in Vercel Environment Variables.
3. Redeploy — the site automatically loads GA4 with IP anonymization enabled (`src/components/GoogleAnalytics.tsx`) without transmitting sensitive patient form fields.
4. Configure Key Events (Conversions) in GA4 for page views of `/appointments`, click-to-call `tel:` links, and WhatsApp CTA clicks.
