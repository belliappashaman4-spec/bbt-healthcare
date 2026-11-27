-- =============================================================================
-- BBT Healthcare, Hebbagodi — Verified Initial Seed Data
-- Run this after 001_initial_schema.sql in Supabase SQL Editor.
-- Note: Zero fabricated doctors, zero fabricated reviews, zero fabricated packages.
-- Add verified doctors, Google reviews, and packages via the Admin Dashboard.
-- =============================================================================

INSERT INTO public.site_settings (
  id,
  hospital_name,
  tagline,
  address,
  locality,
  city,
  state,
  postal_code,
  phone,
  emergency_phone,
  whatsapp_number,
  email,
  opd_hours,
  daycare_hours,
  google_profile_url,
  google_maps_embed_url,
  google_maps_directions_url
)
VALUES (
  1,
  'BBT Healthcare',
  'Care. Compassion. Commitment. — Multispeciality Outpatient, Day Care & Surgical Consultation Centre in Hebbagodi, Bengaluru',
  'Opp. GM Infinity, Near Kritan Asta Apartment, Thirupalya Main Rd, Neotown, Electronic City, Hebbagodi, Bengaluru, Karnataka 560100',
  'Neotown, Electronic City, Hebbagodi',
  'Bengaluru',
  'Karnataka',
  '560100',
  '+91 91802 84229',
  '+91 77952 08640',
  '919180284229',
  'bbt.healthcare@gmail.com',
  'Mon – Sat: 9:00 AM – 9:00 PM | Sun: By Prior Appointment',
  'Premium Day Care & Acute Monitoring available — call reception to confirm immediate bed readiness',
  'https://share.google/aMSBo0q7sZPv0z0kC',
  'https://www.google.com/maps?q=Opp+GM+Infinity+Thirupalya+Main+Rd+Neotown+Electronic+City+Hebbagodi+Karnataka+560100&output=embed',
  'https://www.google.com/maps/search/?api=1&query=BBT+Healthcare+Opp+GM+Infinity+Thirupalya+Main+Rd+Neotown+Electronic+City+Hebbagodi+Karnataka+560100'
)
ON CONFLICT (id) DO NOTHING;

-- Seed all 10 verified clinical & surgical specialities provided by BBT Healthcare
INSERT INTO public.departments (
  slug, name, short_name, category, icon_name, summary, introduction,
  treatments, diagnostics, conditions, faqs, seo_title, seo_description, display_order
)
VALUES
(
  'general-physician',
  'General Physician & Family Medicine',
  'General Physician',
  'Primary & Internal Medicine',
  'Stethoscope',
  'Comprehensive primary medical consultations, acute illness evaluation, preventive screenings, and continuity of care for adults and families in Hebbagodi.',
  'Our General Physician department serves as the first point of contact for everyday health concerns, acute fevers, infections, lifestyle conditions, and preventive health guidance. With integrated blood investigation facilities, ECG, nebulization, and day-care observation under one roof, patients receive prompt evaluation without fragmented referrals.',
  '["Acute illness and fever evaluation","Hypertension and diabetes screening & follow-up","Respiratory infection management & nebulization","Preventive adult check-ups and health counselling","Day-care IV fluid and symptom stabilisation","Coordinated referral to surgical and medical specialists"]'::jsonb,
  '["In-house Blood Investigation Facility","12-Lead Resting ECG","Vital signs & SpO2 monitoring","Point-of-care glucose and clinical triage"]'::jsonb,
  '["Viral and bacterial fevers","Upper & lower respiratory infections","Hypertension and elevated cholesterol","Type 2 diabetes and thyroid disorders","Gastritis, dehydration & fatigue","Seasonal allergies and asthma flare-ups"]'::jsonb,
  '[{"question":"When should I consult a General Physician at BBT Healthcare?","answer":"Consult a general physician for persistent fever, cough, body aches, blood pressure or sugar monitoring, digestive discomfort, fatigue, or routine preventive health guidance."},{"question":"Can blood tests and ECG be done during the same visit?","answer":"Yes. BBT Healthcare Hebbagodi features an in-house blood investigation facility and ECG suite so prescribed diagnostic tests can be completed seamlessly during your OPD visit."}]'::jsonb,
  'General Physician in Hebbagodi, Bengaluru | BBT Healthcare',
  'Consult experienced general physicians at BBT Healthcare, Hebbagodi, Bengaluru for fever care, chronic disease follow-up, blood investigations, ECG, and day-care monitoring.',
  1
),
(
  'pediatrics',
  'Pediatrics & Child Care',
  'Pediatrician',
  'Women & Child Care',
  'Baby',
  'Dedicated outpatient medical care for infants, children, and adolescents covering acute pediatric illnesses, growth monitoring, and respiratory support.',
  'The Pediatrics department at BBT Healthcare in Hebbagodi provides attentive, child-friendly medical consultations in a calm outpatient setting. Supported by pediatric nebulization with oxygen therapy, blood diagnostics, nursing care, and day-care observation bays, families receive reassuring clinical care close to home.',
  '["Newborn, infant, and adolescent outpatient consultations","Pediatric fever, infection, and dehydration management","Growth, nutrition, and developmental monitoring","Childhood asthma & wheezing care with oxygen nebulization","Pediatric day-care observation and nursing support"]'::jsonb,
  '["Pediatric clinical assessment & growth tracking","In-house blood investigation facility","Pulse oximetry & respiratory monitoring"]'::jsonb,
  '["Pediatric fevers and viral infections","Cough, colds, bronchiolitis & childhood asthma","Ear and throat infections","Acute gastroenteritis & dehydration","Nutritional deficiencies & skin rashes"]'::jsonb,
  '[{"question":"Is nebulization available for children with wheezing or cough?","answer":"Yes. BBT Healthcare provides supervised nebulization with oxygen therapy and nursing support for children requiring acute respiratory relief."}]'::jsonb,
  'Pediatrician in Hebbagodi, Bengaluru | Child Care at BBT Healthcare',
  'Book a pediatrician appointment at BBT Healthcare, Hebbagodi, Bengaluru for child consultations, fever management, growth tracking, and oxygen nebulization.',
  2
),
(
  'general-laparoscopic-robotic-surgery',
  'General, Laparoscopic & Robotic Surgery',
  'General Laparoscopic & Robotic Surgeon',
  'Surgical & Robotic',
  'Microscope',
  'Minimally invasive surgical consultations, laparoscopic and robotic-assisted procedure planning, minor OT procedures, and structured post-operative care.',
  'Our General, Laparoscopic and Robotic Surgery speciality offers specialist surgical evaluation for abdominal, hernia, gallbladder, anorectal, and soft-tissue conditions. Minor OT cases and post-surgical dressing/monitoring are handled on-site in our sterile Minor OT and Premium Day Care facility, while complex laparoscopic and robotic surgeries are planned with clinical precision.',
  '["General surgical evaluation and second opinions","Minimally invasive laparoscopic surgery planning","Robotic-assisted surgical consultation","Minor OT procedures (excisions, incision & drainage, wound repair)","Post-operative wound care, suture removal & day-care recovery"]'::jsonb,
  '["Pre-operative blood investigation panel","Pre-anesthetic ECG evaluation","Clinical surgical assessment & post-op monitoring"]'::jsonb,
  '["Gallbladder stones and appendicitis","Inguinal, umbilical & incisional hernias","Lipomas, sebaceous cysts & abscesses","Piles, fissures, and pilonidal sinus","Soft-tissue trauma and minor surgical wounds"]'::jsonb,
  '[{"question":"Are minor surgical procedures performed on-site at BBT Healthcare?","answer":"Yes. BBT Healthcare has a dedicated Minor OT for day-care minor surgical procedures, wound suturing, cyst removals, and abscess drainage, backed by tertiary-grade day-care monitoring."}]'::jsonb,
  'General, Laparoscopic & Robotic Surgeon in Hebbagodi, Bengaluru | BBT Healthcare',
  'Consult a General, Laparoscopic and Robotic Surgeon at BBT Healthcare, Hebbagodi, Bengaluru for minimally invasive surgical care, Minor OT cases, and day-care recovery.',
  3
),
(
  'gynecology-obstetrics',
  'Gynecologist & Obstetrics',
  'Gynecologist & Obstetrics',
  'Women & Child Care',
  'HeartHandshake',
  'Respectful, confidential women''s healthcare spanning antenatal guidance, menstrual and hormonal care, PCOS evaluation, and preventive gynecological consultations.',
  'BBT Healthcare''s Gynecology & Obstetrics department supports women across every life stage in a private, dignified Premium OPD environment. From routine reproductive health and prenatal follow-ups to hormonal evaluation and day-care support, care is tailored to patient comfort and clinical clarity.',
  '["Antenatal and postnatal outpatient consultations","Menstrual disorder and PCOS evaluation","Preventive gynecological screening & counselling","Perimenopause and menopause management","Day-care IV iron/hydration therapy under nursing supervision"]'::jsonb,
  '["Complete blood investigations & hormonal profiles","Anemia, thyroid & gestational diabetes lab panels","Vital signs monitoring & clinical evaluation"]'::jsonb,
  '["Irregular periods and PCOS","Antenatal care and pregnancy follow-up","Pelvic pain, fibroids & urinary infections","Anemia and nutritional health in women","Menopausal symptoms"]'::jsonb,
  '[{"question":"Does BBT Healthcare offer private consultation suites for gynecology visits?","answer":"Yes. Our Premium OPD experience is designed for privacy, minimal waiting, and unhurried specialist consultations with on-site blood lab and pharmacy support."}]'::jsonb,
  'Gynecologist & Obstetrician in Hebbagodi, Bengaluru | BBT Healthcare',
  'Book a Gynecologist and Obstetrics consultation at BBT Healthcare, Hebbagodi, Bengaluru for women''s health, antenatal care, PCOS management, and diagnostic support.',
  4
),
(
  'plastic-surgery',
  'Plastic & Reconstructive Surgery',
  'Plastic Surgeon',
  'Surgical & Robotic',
  'Sparkles',
  'Specialist reconstructive, trauma wound, scar revision, and minor aesthetic surgical consultations supported by sterile Minor OT and day-care recovery.',
  'Our Plastic Surgery department combines reconstructive precision with careful functional and cosmetic outcomes. Whether managing facial or hand lacerations after trauma, revising scars, or removing benign skin lesions in our Minor OT, every consultation prioritizes safety and evidence-based care.',
  '["Reconstructive surgical consultations","Trauma laceration and delicate wound repair","Scar revision and keloid management","Benign skin lesion, mole & cyst excision in Minor OT","Post-burn and post-injury reconstructive planning"]'::jsonb,
  '["Pre-procedure blood investigations","Sterile Minor OT assessment","Structured wound-healing follow-ups"]'::jsonb,
  '["Facial and hand soft-tissue injuries","Hypertrophic scars and keloids","Skin cysts, lipomas & benign growths","Non-healing wounds and reconstructive defects","Post-trauma cosmetic rehabilitation"]'::jsonb,
  '[{"question":"Can traumatic cuts or scars be assessed by a Plastic Surgeon?","answer":"Yes. Our Plastic Surgery consultations work closely with Trauma Care and Minor OT services for precision wound closure and scar management."}]'::jsonb,
  'Plastic & Reconstructive Surgeon in Hebbagodi, Bengaluru | BBT Healthcare',
  'Consult a Plastic Surgeon at BBT Healthcare, Hebbagodi, Bengaluru for reconstructive care, trauma wound repair, scar management, and Minor OT procedures.',
  5
),
(
  'orthopedics',
  'Orthopedics & Trauma Care',
  'Orthopedic',
  'Surgical & Robotic',
  'Bone',
  'Comprehensive musculoskeletal, joint pain, sports injury, fracture stabilisation, and acute trauma consultations in Hebbagodi.',
  'The Orthopedics department at BBT Healthcare addresses bone, joint, ligament, and spine concerns alongside acute trauma stabilisation. Patients benefit from prompt injury triage, splinting/casting coordination, Minor OT wound management, and tailored rehabilitation guidance.',
  '["Joint pain, arthritis & back pain consultations","Fracture assessment, splinting & trauma stabilisation","Sports injury and ligament sprain management","Minor orthopedic procedures and wound care","Post-operative orthopedic recovery follow-up"]'::jsonb,
  '["Inflammatory & bone-health blood investigations","Clinical musculoskeletal & neurovascular evaluation","Day-care pain relief and acute observation"]'::jsonb,
  '["Knee, shoulder & hip arthritis","Back pain, sciatica & cervical spondylosis","Fractures, sprains & sports injuries","Road traffic & workplace orthopedic trauma","Tendinitis, heel pain & carpal tunnel syndrome"]'::jsonb,
  '[{"question":"Do you handle acute orthopedic injuries and minor trauma?","answer":"Yes. BBT Healthcare provides Trauma Care stabilisation, orthopedic assessment, wound care in Minor OT, and day-care observation."}]'::jsonb,
  'Orthopedic Doctor in Hebbagodi, Bengaluru | Bone & Trauma Care at BBT Healthcare',
  'Consult an Orthopedic specialist at BBT Healthcare, Hebbagodi, Bengaluru for joint pain, spine care, sports injuries, fractures, and acute trauma care.',
  6
),
(
  'internal-medicine',
  'Internal Medicine',
  'Internal Medicine',
  'Primary & Internal Medicine',
  'Activity',
  'Specialist diagnosis and long-term management of complex adult illnesses, multi-system chronic disorders, infectious diseases, and critical day-care monitoring.',
  'Internal Medicine at BBT Healthcare focuses on complex diagnostic challenges and multi-organ medical conditions in adults. Backed by tertiary care monitoring in our Premium Day Care facility, oxygen therapy, ECG, and comprehensive blood investigations, our specialists deliver methodical, evidence-based adult medicine.',
  '["Complex adult medical diagnosis & multi-morbidity care","Advanced diabetes, hypertension & metabolic management","Infectious disease and prolonged fever workup","Tertiary-grade vital monitoring in Day Care","Oxygen therapy, IV medication infusions & stabilisation"]'::jsonb,
  '["Comprehensive blood chemistry, hematology & organ function panels","12-Lead ECG & continuous day-care cardiac/SpO2 monitoring","Arterial oxygen & clinical stabilization protocols"]'::jsonb,
  '["Uncontrolled diabetes & resistant hypertension","Chronic respiratory & multi-system illnesses","Complex infections (dengue, typhoid, pneumonia)","Anemia, electrolyte imbalances & autoimmune workups","Acute medical exacerbations needing day-care monitoring"]'::jsonb,
  '[{"question":"How is Internal Medicine different from a General Physician visit?","answer":"Internal Medicine specialists focus specifically on complex adult conditions, multi-system diseases, and closely monitored medical stabilization, working seamlessly alongside our general physicians."}]'::jsonb,
  'Internal Medicine Specialist in Hebbagodi, Bengaluru | BBT Healthcare',
  'Consult an Internal Medicine specialist at BBT Healthcare, Hebbagodi, Bengaluru for complex adult illnesses, chronic disease care, blood diagnostics, and day-care monitoring.',
  7
),
(
  'cardiology',
  'Cardiology & Heart Care',
  'Cardiologist',
  'Specialty Medicine',
  'HeartPulse',
  'Preventive and clinical cardiology consultations, chest pain evaluation, hypertension and lipid management, resting ECG, and monitored day-care observation.',
  'Our Cardiology speciality in Hebbagodi delivers attentive heart health evaluation—from early preventive risk assessment to management of hypertension, palpitations, and coronary risk factors. With on-site ECG, cardiac blood markers, and tertiary-level monitoring in our Day Care facility, patients receive timely clinical insight.',
  '["Preventive heart risk & lipid management consultations","Hypertension, palpitation & breathlessness evaluation","Post-cardiac procedure follow-up and medication optimisation","Resting ECG interpretation and cardiac risk stratification","Monitored day-care observation and oxygen support when indicated"]'::jsonb,
  '["12-Lead Electrocardiography (ECG)","Cardiac biomarker & lipid profile blood investigations","Continuous multi-parameter monitoring in Day Care"]'::jsonb,
  '["Hypertension (high blood pressure)","Dyslipidemia (high cholesterol)","Palpitations and arrhythmia evaluation","Exertional chest discomfort & breathlessness","Preventive cardiovascular screening for diabetics"]'::jsonb,
  '[{"question":"Is ECG available on-site during a Cardiology visit?","answer":"Yes. BBT Healthcare provides on-site ECG testing along with blood investigations and continuous day-care monitoring when clinically advised. For severe acute chest pain, please seek immediate 24/7 emergency casualty care or dial 108."}]'::jsonb,
  'Cardiologist in Hebbagodi, Bengaluru | Heart Care & ECG at BBT Healthcare',
  'Book a Cardiology consultation at BBT Healthcare, Hebbagodi, Bengaluru for heart health evaluation, blood pressure management, on-site ECG, and cardiac risk assessment.',
  8
),
(
  'ent-surgery',
  'ENT Surgery (Ear, Nose & Throat)',
  'ENT Surgeon',
  'Surgical & Robotic',
  'Ear',
  'Specialist medical and surgical care for ear, sinus, throat, voice, allergy, and balance disorders, with Minor OT support for outpatient ENT procedures.',
  'BBT Healthcare''s ENT Surgery department treats acute and chronic ear, nose, sinus, and throat conditions for both children and adults. Common outpatient procedures, foreign body removals, ear cleaning, and surgical planning are supported by our Minor OT and pharmacy facilities.',
  '["Ear, nose, throat & sinus specialist consultations","Allergic rhinitis, sinusitis & snoring evaluation","Vertigo, hearing loss & tinnitus assessment","Outpatient ENT procedures and foreign body removal in Minor OT","Surgical consultation for tonsils, adenoids, septum & sinus care"]'::jsonb,
  '["Detailed ENT clinical examination","Pre-procedure blood investigation panels","Allergy and infection laboratory workup"]'::jsonb,
  '["Chronic sinusitis & nasal polyps","Ear infections, wax impaction & ear pain","Tonsillitis, sore throat & voice hoarseness","Vertigo and balance disorders","Allergic rhinitis and nasal blockage"]'::jsonb,
  '[{"question":"Can ear wax removal or foreign body removal be done in OPD?","answer":"Yes. Routine outpatient ENT procedures can be safely performed by our ENT specialist using dedicated clinical instruments and Minor OT support where required."}]'::jsonb,
  'ENT Surgeon in Hebbagodi, Bengaluru | Ear, Nose & Throat Care | BBT Healthcare',
  'Consult an ENT Surgeon at BBT Healthcare, Hebbagodi, Bengaluru for ear infections, sinusitis, throat disorders, vertigo, and outpatient ENT procedures.',
  9
),
(
  'urology-robotic-kidney-transplant',
  'Urology & Robotic Kidney Transplant',
  'Urologist & Robotic Kidney Transplant Surgeons',
  'Surgical & Robotic',
  'ShieldPlus',
  'Subspecialty urological care, kidney stone & prostate evaluation, robotic kidney transplant consultations, and sterile Foley''s catheterization services.',
  'Our Urology & Robotic Kidney Transplant department offers expert consultation for urinary tract, kidney stone, prostate, and renal transplant care. Patients also have direct access to sterile nursing and urological support services on-site, including Foley''s catheterization, catheter changes, urine and renal blood investigations, and day-care monitoring.',
  '["Kidney stone & urinary tract disease evaluation","Prostate health (BPH) and voiding disorder management","Robotic urology & robotic kidney transplant consultation","Sterile Foley''s catheterization and catheter care","Post-transplant and post-urological surgery outpatient follow-up"]'::jsonb,
  '["Renal function tests (RFT), electrolytes & urine lab investigations","Pre-operative and post-transplant blood panels","Clinical urological assessment & day-care observation"]'::jsonb,
  '["Kidney and ureteric stones","Urinary tract infections (UTIs) and hematuria","Enlarged prostate (BPH) and urinary retention","Chronic kidney disease surgical & transplant evaluation","Male urological and bladder health concerns"]'::jsonb,
  '[{"question":"Is Foley''s catheterization available as an outpatient or day-care service?","answer":"Yes. BBT Healthcare provides sterile Foley''s catheterization, catheter replacement, and bladder care performed under clinical supervision."}]'::jsonb,
  'Urologist & Robotic Kidney Transplant Surgeon in Hebbagodi, Bengaluru | BBT Healthcare',
  'Consult a Urologist and Robotic Kidney Transplant specialist at BBT Healthcare, Hebbagodi, Bengaluru for kidney stones, prostate care, and Foley''s catheterization.',
  10
)
ON CONFLICT (slug) DO NOTHING;

-- Seed default weekly OPD appointment slots (Mon-Sat: 09:00 AM - 07:30 PM, 30-min intervals)
INSERT INTO public.appointment_slots (day_of_week, slot_time, slot_label, max_bookings, is_blocked)
SELECT
  dow,
  slot.t,
  slot.l,
  3,
  FALSE
FROM generate_series(1, 6) AS dow
CROSS JOIN (
  VALUES
    ('09:00', '09:00 AM'),
    ('09:30', '09:30 AM'),
    ('10:00', '10:00 AM'),
    ('10:30', '10:30 AM'),
    ('11:00', '11:00 AM'),
    ('11:30', '11:30 AM'),
    ('12:00', '12:00 PM'),
    ('12:30', '12:30 PM'),
    ('15:00', '03:00 PM'),
    ('15:30', '03:30 PM'),
    ('16:00', '04:00 PM'),
    ('16:30', '04:30 PM'),
    ('17:00', '05:00 PM'),
    ('17:30', '05:30 PM'),
    ('18:00', '06:00 PM'),
    ('18:30', '06:30 PM'),
    ('19:00', '07:00 PM'),
    ('19:30', '07:30 PM'),
    ('20:00', '08:00 PM'),
    ('20:30', '08:30 PM')
) AS slot(t, l)
WHERE NOT EXISTS (SELECT 1 FROM public.appointment_slots LIMIT 1);

-- Seed initial gallery items pointing to local optimised photography
INSERT INTO public.gallery_items (title, category, caption, image_url, display_order)
SELECT * FROM (
  VALUES
    ('BBT Healthcare Reception, Hebbagodi', 'Reception & OPD', 'Warm, welcoming front reception desk at Opp. GM Infinity, Thirupalya Main Rd, Neotown, Electronic City, Hebbagodi.', '/images/bbt-reception.jpg', 1),
    ('Premium OPD Consultation Lounge', 'Premium OPD', 'Sunlit, unhurried outpatient reception and private consultation suites designed for patient comfort.', '/images/premium-opd.jpg', 2),
    ('Observation Ward & Tertiary Monitoring Bay', 'Day Care', 'Dedicated observation and day-care ward equipped with multi-parameter patient monitoring and privacy bays.', '/images/bbt-observation-ward.jpg', 3),
    ('Minor OT & Minimally Invasive Surgical Suite', 'Surgical & OT', 'Sterile procedure and surgical environment supporting Minor OT cases and specialist surgical pathways.', '/images/surgical-robotic-suite.jpg', 4),
    ('Blood Investigation Lab & ECG Suite', 'Diagnostics', 'In-house clinical pathology workstation and resting 12-lead ECG bay for prompt diagnostic turnaround.', '/images/diagnostics-lab-ecg.jpg', 5)
) AS g(title, category, caption, image_url, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.gallery_items LIMIT 1);
