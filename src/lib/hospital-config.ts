import type {
  Department,
  FacilityItem,
  GalleryItem,
  SiteSettings,
} from "@/types/hospital";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.bbthealthcare.in";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  hospital_name: "BBT Healthcare",
  tagline:
    "Care. Compassion. Commitment. — Multispeciality Outpatient, Day Care & Surgical Consultation Centre in Hebbagodi, Electronic City, Bengaluru",
  address:
    process.env.NEXT_PUBLIC_HOSPITAL_ADDRESS ||
    "Opp. GM Infinity, Near Kritan Asta Apartment, Thirupalya Main Rd, Neotown, Electronic City, Hebbagodi, Bengaluru, Karnataka 560100",
  locality: "Neotown, Electronic City, Hebbagodi",
  city: "Bengaluru",
  state: "Karnataka",
  postal_code: "560100",
  phone: process.env.NEXT_PUBLIC_HOSPITAL_PHONE || "+91 91802 84229",
  emergency_phone:
    process.env.NEXT_PUBLIC_EMERGENCY_PHONE || "+91 77952 08640",
  whatsapp_number:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919180284229",
  email: process.env.NEXT_PUBLIC_HOSPITAL_EMAIL || "bbt.healthcare@gmail.com",
  opd_hours: "Mon – Sat: 9:00 AM – 9:00 PM | Sun: By Prior Appointment",
  daycare_hours:
    "Premium Day Care & Acute Monitoring — Call reception to confirm immediate bed readiness",
  emergency_note:
    "For life-threatening emergencies, call 108 immediately or go to the nearest 24/7 emergency casualty. For acute trauma stabilisation, urgent triage, or day-care procedures at BBT Healthcare, call +91 91802 84229 or +91 77952 08640 directly.",
  google_profile_url: "https://share.google/aMSBo0q7sZPv0z0kC",
  google_maps_embed_url:
    "https://www.google.com/maps?q=Opp+GM+Infinity+Thirupalya+Main+Rd+Neotown+Electronic+City+Hebbagodi+Karnataka+560100&output=embed",
  google_maps_directions_url:
    "https://www.google.com/maps/search/?api=1&query=BBT+Healthcare+Opp+GM+Infinity+Thirupalya+Main+Rd+Neotown+Electronic+City+Hebbagodi+Karnataka+560100",
  logo_url: "/images/bbt-logo.png",
  announcement_bar: "",
};

/**
 * Verified Clinical & Surgical Specialities provided by BBT Healthcare, Hebbagodi.
 * Also seeded in Supabase `departments` table and editable via the Admin Dashboard.
 */
export const VERIFIED_DEPARTMENTS: Department[] = [
  {
    id: "dept-general-physician",
    slug: "general-physician",
    name: "General Physician & Family Medicine",
    short_name: "General Physician",
    category: "Primary & Internal Medicine",
    icon_name: "Stethoscope",
    summary:
      "Comprehensive primary medical consultations, acute illness evaluation, chronic disease follow-up, and preventive care for families in Hebbagodi.",
    introduction:
      "Our General Physician department serves as your trusted first point of care in Hebbagodi for acute fevers, infections, lifestyle conditions, and preventive health guidance. With our in-house blood investigation facility, resting ECG, oxygen nebulization, and day-care observation bays under one roof, patients receive prompt clinical evaluation without unnecessary delays.",
    treatments: [
      "Acute fever, viral and bacterial infection evaluation",
      "Hypertension, diabetes, and cholesterol screening & follow-up",
      "Respiratory illness care including nebulization with oxygen therapy",
      "Preventive adult health evaluations and medical counselling",
      "Day-care IV hydration and monitored symptom relief",
      "Seamless referral to surgical and subspecialty consultants",
    ],
    diagnostics: [
      "In-house Blood Investigation Facility (CBC, metabolic, infection & organ panels)",
      "12-Lead Resting ECG",
      "Vital signs, blood pressure & pulse oximetry assessment",
      "Point-of-care capillary blood glucose monitoring",
    ],
    conditions: [
      "Seasonal fevers, dengue & typhoid screening",
      "Upper and lower respiratory tract infections",
      "Hypertension and dyslipidemia",
      "Type 2 diabetes and thyroid disorders",
      "Acute gastritis, dehydration, and fatigue",
      "Allergies and mild-to-moderate asthma flare-ups",
    ],
    faqs: [
      {
        question:
          "When should I consult a General Physician at BBT Healthcare, Hebbagodi?",
        answer:
          "Book a general physician consultation for persistent fever, cough, throat or chest symptoms, blood pressure or sugar monitoring, digestive discomfort, unexplained fatigue, or preventive health check-ups.",
      },
      {
        question:
          "Can prescribed blood tests and ECG be completed during the same OPD visit?",
        answer:
          "Yes. BBT Healthcare Hebbagodi houses a dedicated Blood Investigation Facility, ECG station, and in-house pharmacy so diagnostics and initial medications are coordinated smoothly during your visit.",
      },
      {
        question:
          "What if my condition needs short-term IV fluids or oxygen monitoring?",
        answer:
          "Patients requiring short-stay observation, IV medications, nebulization, or oxygen support can be cared for directly in our Premium Day Care facility with tertiary-grade monitoring.",
      },
    ],
    seo_title: "General Physician in Hebbagodi, Bengaluru | BBT Healthcare",
    seo_description:
      "Consult a General Physician at BBT Healthcare, Hebbagodi, Bengaluru for fever evaluation, diabetes & BP care, blood investigations, ECG, and day-care observation.",
    display_order: 1,
    is_featured: true,
    is_active: true,
  },
  {
    id: "dept-pediatrics",
    slug: "pediatrics",
    name: "Pediatrics & Child Care",
    short_name: "Pediatrician",
    category: "Women & Child Care",
    icon_name: "Baby",
    summary:
      "Attentive outpatient care for infants, children, and adolescents including acute illness care, growth tracking, and respiratory nebulization.",
    introduction:
      "The Pediatrics department at BBT Healthcare in Hebbagodi delivers calm, family-centred consultations for newborns, toddlers, school-age children, and teenagers. Backed by pediatric nebulization with oxygen therapy, nursing support, in-house blood investigations, and day-care observation, parents get dependable medical guidance close to Electronic City and Bommasandra.",
    treatments: [
      "Infant, child, and adolescent outpatient consultations",
      "Management of pediatric fevers, ear/throat infections & viral illnesses",
      "Growth, weight, and nutritional milestone monitoring",
      "Pediatric wheezing & asthma relief with oxygen nebulization",
      "Supervised oral rehydration & short-stay day-care observation",
    ],
    diagnostics: [
      "Pediatric clinical examination & growth charting",
      "In-house Blood Investigation Facility with gentle sample collection",
      "Pulse oximetry and respiratory effort monitoring",
    ],
    conditions: [
      "Acute childhood fevers and viral infections",
      "Cough, cold, croup, bronchiolitis & childhood asthma",
      "Acute gastroenteritis and dehydration",
      "Ear infections, tonsillitis & pediatric skin rashes",
      "Nutritional deficiencies and appetite concerns",
    ],
    faqs: [
      {
        question:
          "Is pediatric nebulization with oxygen therapy available at BBT Healthcare?",
        answer:
          "Yes. Our clinical nursing team provides supervised nebulization with oxygen therapy in a calm setting for children experiencing wheezing or acute respiratory distress.",
      },
      {
        question:
          "Should I book an appointment in advance for a Pediatrician in Hebbagodi?",
        answer:
          "Booking online reserves your preferred consultation slot and keeps waiting times minimal for young children. For urgent high fever or breathing difficulty, please call our reception directly before travelling.",
      },
    ],
    seo_title:
      "Pediatrician in Hebbagodi, Bengaluru | Child Care at BBT Healthcare",
    seo_description:
      "Book a Pediatrician consultation at BBT Healthcare, Hebbagodi, Bengaluru for child fever care, growth tracking, respiratory nebulization, and compassionate OPD care.",
    display_order: 2,
    is_featured: true,
    is_active: true,
  },
  {
    id: "dept-laparoscopic-robotic",
    slug: "general-laparoscopic-robotic-surgery",
    name: "General, Laparoscopic & Robotic Surgery",
    short_name: "General Laparoscopic & Robotic Surgeon",
    category: "Surgical & Robotic",
    icon_name: "Microscope",
    summary:
      "Specialist evaluation for minimally invasive laparoscopic and robotic surgeries, sterile Minor OT procedures, and structured post-operative care.",
    introduction:
      "Our General, Laparoscopic and Robotic Surgery speciality brings modern minimally invasive surgical expertise to Hebbagodi. From evaluating abdominal, gallbladder, hernia, and anorectal conditions for laparoscopic or robotic-assisted surgery to performing day-care Minor OT procedures and structured wound follow-up, every care pathway focuses on precision and faster recovery.",
    treatments: [
      "General surgical consultation and second-opinion review",
      "Minimally invasive laparoscopic surgical planning",
      "Robotic-assisted surgical consultation and pathway coordination",
      "On-site Minor OT cases (cyst/lipoma excision, abscess drainage, suturing)",
      "Post-operative wound dressings, suture removal & day-care recovery",
    ],
    diagnostics: [
      "Pre-operative blood investigation panel (CBC, coagulation, metabolic)",
      "Pre-anesthetic 12-Lead ECG",
      "Detailed clinical surgical examination and post-op monitoring",
    ],
    conditions: [
      "Gallbladder stones (cholelithiasis) & appendicitis",
      "Inguinal, umbilical, and incisional hernias",
      "Lipomas, sebaceous cysts, and localized abscesses",
      "Hemorrhoids (piles), anal fissures, and pilonidal sinus",
      "Soft-tissue injuries requiring Minor OT repair",
    ],
    faqs: [
      {
        question:
          "Which surgical procedures can be performed directly in the Minor OT at BBT Healthcare?",
        answer:
          "Day-care Minor OT cases such as abscess incision and drainage, superficial cyst or lipoma excisions, precision wound suturing, and specialized dressing changes are managed on-site with sterile nursing and day-care recovery support.",
      },
      {
        question:
          "How are laparoscopic and robotic surgery consultations handled?",
        answer:
          "Our surgical specialist evaluates your clinical reports, explains minimally invasive laparoscopic versus robotic-assisted options clearly, coordinates pre-operative blood tests and ECG, and manages your post-operative follow-up locally in Hebbagodi.",
      },
    ],
    seo_title:
      "General, Laparoscopic & Robotic Surgeon in Hebbagodi, Bengaluru | BBT Healthcare",
    seo_description:
      "Consult a General, Laparoscopic and Robotic Surgeon at BBT Healthcare, Hebbagodi, Bengaluru for minimally invasive surgery planning, Minor OT cases, and day-care recovery.",
    display_order: 3,
    is_featured: true,
    is_active: true,
  },
  {
    id: "dept-gynecology-obstetrics",
    slug: "gynecology-obstetrics",
    name: "Gynecologist & Obstetrics",
    short_name: "Gynecologist & Obstetrics",
    category: "Women & Child Care",
    icon_name: "HeartHandshake",
    summary:
      "Private, attentive women's healthcare covering antenatal guidance, menstrual and PCOS management, hormonal evaluation, and preventive gynecology.",
    introduction:
      "BBT Healthcare's Gynecology & Obstetrics department provides respectful, confidential consultations across adolescence, maternity, and midlife health. Our Premium OPD suites ensure comfort and privacy, supported on-site by blood investigations, nursing services, day-care IV therapy, and an in-house pharmacy.",
    treatments: [
      "Antenatal and postnatal outpatient follow-up & guidance",
      "Menstrual irregularity, PCOS, and hormonal evaluation",
      "Preventive gynecological health screenings and counselling",
      "Perimenopause and menopause symptom care",
      "Supervised day-care IV hydration or iron infusions when prescribed",
    ],
    diagnostics: [
      "Complete blood, thyroid, anemia & hormonal laboratory profiles",
      "Gestational diabetes and routine antenatal blood investigations",
      "Blood pressure, weight, and clinical obstetric assessment",
    ],
    conditions: [
      "Polycystic Ovary Syndrome (PCOS) and irregular cycles",
      "Routine antenatal monitoring and postnatal recovery",
      "Pelvic pain, uterine fibroids & recurrent UTIs",
      "Iron-deficiency anemia and nutritional deficiencies",
      "Perimenopausal and menopausal health concerns",
    ],
    faqs: [
      {
        question:
          "Are gynecology consultations conducted in private suites at BBT Healthcare?",
        answer:
          "Yes. Our Premium OPD layout prioritizes privacy, calm waiting areas, and unhurried consultations with dedicated nursing assistance.",
      },
      {
        question:
          "Can antenatal blood tests be done at BBT Healthcare Hebbagodi?",
        answer:
          "Yes, routine antenatal blood panels, thyroid tests, hemoglobin checks, and blood sugar profiles are available through our in-house Blood Investigation Facility.",
      },
    ],
    seo_title:
      "Gynecologist & Obstetrician in Hebbagodi, Bengaluru | BBT Healthcare",
    seo_description:
      "Consult a Gynecologist & Obstetrician at BBT Healthcare, Hebbagodi, Bengaluru for women's health, antenatal follow-up, PCOS care, and private Premium OPD consultations.",
    display_order: 4,
    is_featured: true,
    is_active: true,
  },
  {
    id: "dept-plastic-surgery",
    slug: "plastic-surgery",
    name: "Plastic & Reconstructive Surgery",
    short_name: "Plastic Surgeon",
    category: "Surgical & Robotic",
    icon_name: "Sparkles",
    summary:
      "Reconstructive surgical consultations, precision trauma laceration repair, scar revision, and minor aesthetic procedures supported by Minor OT.",
    introduction:
      "Our Plastic & Reconstructive Surgery department focuses on restoring both form and function with meticulous surgical technique. Working closely with our Trauma Care and Minor OT teams, consultations cover delicate wound closures, scar and keloid management, benign skin lesion excisions, and reconstructive surgical planning.",
    treatments: [
      "Reconstructive and cosmetic surgical consultations",
      "Fine surgical repair of facial and hand trauma lacerations",
      "Scar revision and keloid therapy planning",
      "Minor OT excision of benign skin lesions, moles, and cysts",
      "Post-injury and post-burn reconstructive follow-up",
    ],
    diagnostics: [
      "Pre-procedure blood investigations and clinical screening",
      "Sterile Minor OT procedure readiness",
      "Structured wound-healing assessments",
    ],
    conditions: [
      "Facial, hand, and soft-tissue trauma wounds",
      "Hypertrophic scars, contractures, and keloids",
      "Benign skin growths, cysts, and lipomas",
      "Complex non-healing wounds needing reconstructive care",
      "Post-trauma functional and aesthetic rehabilitation",
    ],
    faqs: [
      {
        question:
          "Can a Plastic Surgeon evaluate acute cuts or facial injuries at BBT Healthcare?",
        answer:
          "Yes. Our Plastic Surgery team works alongside our Trauma Care and Minor OT facilities to provide precision wound closure and follow-up scar care.",
      },
    ],
    seo_title:
      "Plastic & Reconstructive Surgeon in Hebbagodi, Bengaluru | BBT Healthcare",
    seo_description:
      "Consult a Plastic Surgeon at BBT Healthcare, Hebbagodi, Bengaluru for reconstructive care, trauma laceration repair, scar management, and Minor OT procedures.",
    display_order: 5,
    is_featured: true,
    is_active: true,
  },
  {
    id: "dept-orthopedics",
    slug: "orthopedics",
    name: "Orthopedics & Musculoskeletal Care",
    short_name: "Orthopedic",
    category: "Surgical & Robotic",
    icon_name: "Bone",
    summary:
      "Bone, joint, spine, sports injury, and acute orthopedic trauma consultations with on-site trauma stabilisation and Minor OT wound care.",
    introduction:
      "The Orthopedics department at BBT Healthcare in Hebbagodi helps patients regain mobility and relieve musculoskeletal pain. From chronic knee arthritis and workplace back strain along the Electronic City IT corridor to acute fractures and road or sports trauma, we provide structured evaluation, acute stabilisation, and follow-up care.",
    treatments: [
      "Knee, hip, shoulder, and spine pain consultations",
      "Acute orthopedic injury triage, splinting & trauma stabilisation",
      "Sports injury, ligament sprain & tendonitis management",
      "Minor OT wound debridement and orthopedic dressing care",
      "Post-fracture and post-surgical orthopedic follow-up",
    ],
    diagnostics: [
      "Bone-health, Vitamin D, calcium & inflammatory blood panels",
      "Focused musculoskeletal and neurovascular clinical exams",
      "Day-care pain management and acute observation",
    ],
    conditions: [
      "Osteoarthritis and degenerative joint pain",
      "Low back pain, sciatica & cervical spondylosis",
      "Fractures, dislocations, and ankle/knee sprains",
      "Workstation posture injuries & tendonitis",
      "Soft-tissue and orthopedic trauma injuries",
    ],
    faqs: [
      {
        question:
          "Does BBT Healthcare handle sudden sprains, falls, or minor trauma injuries?",
        answer:
          "Yes. Our Trauma Care and Orthopedics services provide rapid clinical assessment, stabilisation, wound care in Minor OT, and day-care monitoring when needed.",
      },
    ],
    seo_title:
      "Orthopedic Doctor in Hebbagodi, Bengaluru | Joint & Trauma Care | BBT Healthcare",
    seo_description:
      "Book an Orthopedic specialist at BBT Healthcare, Hebbagodi, Bengaluru for joint pain, back pain, sports injuries, fractures, and acute trauma stabilisation.",
    display_order: 6,
    is_featured: true,
    is_active: true,
  },
  {
    id: "dept-internal-medicine",
    slug: "internal-medicine",
    name: "Internal Medicine",
    short_name: "Internal Medicine",
    category: "Primary & Internal Medicine",
    icon_name: "Activity",
    summary:
      "Expert diagnosis and longitudinal care for complex adult medical conditions, multi-system diseases, and closely monitored day-care stabilisation.",
    introduction:
      "Our Internal Medicine department specializes in managing complex adult illnesses, multi-organ chronic conditions, and diagnostically challenging symptoms. Supported by Tertiary Care Monitoring in Day Care, oxygen therapy, resting ECG, and full blood investigations, patients receive thorough medical decision-making under one roof.",
    treatments: [
      "Complex adult diagnostic workups and second opinions",
      "Multi-system chronic care (diabetes, hypertension, kidney & liver health)",
      "Infectious disease management and prolonged fever evaluation",
      "Tertiary-grade vital monitoring in Premium Day Care",
      "Oxygen therapy, IV antibiotics & electrolyte correction",
    ],
    diagnostics: [
      "Comprehensive biochemistry, liver, renal & hematology blood panels",
      "12-Lead ECG and continuous multi-parameter day-care monitoring",
      "Oxygen saturation and respiratory stabilisation protocols",
    ],
    conditions: [
      "Uncontrolled diabetes and resistant hypertension",
      "Complex viral and bacterial infections (dengue, typhoid, pneumonia)",
      "Electrolyte imbalances, severe anemia & metabolic disorders",
      "Chronic respiratory exacerbations requiring oxygen or nebulization",
      "Multi-morbidity adult medical management",
    ],
    faqs: [
      {
        question:
          "What is Tertiary Care Monitoring in Day Care at BBT Healthcare?",
        answer:
          "It allows patients with acute medical symptoms or those receiving monitored IV infusions, oxygen therapy, or post-procedure recovery to be observed continuously with multi-parameter vitals monitoring under clinical nursing supervision without unnecessary overnight admission when clinically appropriate.",
      },
    ],
    seo_title:
      "Internal Medicine Specialist in Hebbagodi, Bengaluru | BBT Healthcare",
    seo_description:
      "Consult an Internal Medicine doctor at BBT Healthcare, Hebbagodi, Bengaluru for complex adult care, chronic conditions, blood diagnostics, and tertiary day-care monitoring.",
    display_order: 7,
    is_featured: true,
    is_active: true,
  },
  {
    id: "dept-cardiology",
    slug: "cardiology",
    name: "Cardiology & Heart Care",
    short_name: "Cardiologist",
    category: "Specialty Medicine",
    icon_name: "HeartPulse",
    summary:
      "Clinical and preventive heart care including hypertension, cholesterol, palpitation evaluation, on-site 12-lead ECG, and monitored observation.",
    introduction:
      "BBT Healthcare's Cardiology speciality in Hebbagodi offers preventive cardiovascular risk assessment and clinical heart care with direct access to resting 12-lead ECG, cardiac blood panels, oxygen therapy, and continuous multi-parameter monitoring in our Day Care bay.",
    treatments: [
      "Preventive cardiac risk evaluation and lifestyle optimisation",
      "Hypertension, dyslipidemia & heart-failure outpatient management",
      "Evaluation of palpitations, dizziness & exertional breathlessness",
      "Post-angioplasty / post-cardiac procedure follow-up care",
      "On-site ECG review and monitored day-care stabilisation",
    ],
    diagnostics: [
      "12-Lead Resting Electrocardiography (ECG)",
      "Lipid profile, HbA1c, and cardiac-relevant blood investigations",
      "Continuous heart rate, blood pressure & SpO2 monitoring in Day Care",
    ],
    conditions: [
      "High blood pressure (hypertension)",
      "High cholesterol and elevated cardiovascular risk",
      "Palpitations and heart rhythm concerns",
      "Exertional chest discomfort and shortness of breath",
      "Preventive heart screening for adults with diabetes or family history",
    ],
    faqs: [
      {
        question: "Can I get an ECG done during my Cardiology appointment?",
        answer:
          "Yes. Resting 12-lead ECG is available on-site at BBT Healthcare Hebbagodi so your cardiologist can review your tracing promptly during consultation.",
      },
      {
        question:
          "What should I do if someone has sudden severe chest pain?",
        answer:
          "Sudden, crushing chest pain, sweating, or collapse may indicate a heart attack. Call emergency services (108) immediately or go to the nearest 24/7 emergency cardiac casualty rather than waiting for an outpatient slot.",
      },
    ],
    seo_title:
      "Cardiologist in Hebbagodi, Bengaluru | ECG & Heart Care | BBT Healthcare",
    seo_description:
      "Book a Cardiology consultation at BBT Healthcare, Hebbagodi, Bengaluru for preventive heart screening, blood pressure care, on-site ECG, and cardiac follow-up.",
    display_order: 8,
    is_featured: true,
    is_active: true,
  },
  {
    id: "dept-ent-surgery",
    slug: "ent-surgery",
    name: "ENT Surgery (Ear, Nose & Throat)",
    short_name: "ENT Surgeon",
    category: "Surgical & Robotic",
    icon_name: "Ear",
    summary:
      "Medical and surgical ENT consultations for ear infections, sinusitis, throat disorders, vertigo, allergies, and outpatient Minor OT ENT procedures.",
    introduction:
      "Our ENT Surgery speciality cares for both children and adults dealing with ear pain, sinus congestion, allergic rhinitis, throat infections, voice issues, and balance disorders. Outpatient procedures and Minor OT ENT interventions are performed safely on-site with pharmacy and nursing support.",
    treatments: [
      "Comprehensive Ear, Nose, Throat & Sinus consultations",
      "Management of allergic rhinitis, chronic sinusitis & snoring",
      "Vertigo, balance, tinnitus & hearing concern evaluation",
      "Outpatient ENT procedures and foreign-body removal in Minor OT",
      "Pre- and post-surgical ENT consultation (tonsils, septum, sinus)",
    ],
    diagnostics: [
      "Detailed ENT clinical examination",
      "Infection & allergy-focused blood investigation panels",
      "Pre-procedural clinical assessment",
    ],
    conditions: [
      "Acute and chronic sinusitis & nasal blockage",
      "Ear infections, ear pain, and impacted ear wax",
      "Recurrent tonsillitis, sore throat & voice hoarseness",
      "Vertigo and dizziness disorders",
      "Allergic rhinitis and nasal polyps",
    ],
    faqs: [
      {
        question:
          "Do you treat both pediatric and adult ENT problems at BBT Healthcare?",
        answer:
          "Yes. Our ENT specialist evaluates ear infections, enlarged tonsils/adenoids, nasal allergies, and sinus issues for both children and adults.",
      },
    ],
    seo_title:
      "ENT Surgeon in Hebbagodi, Bengaluru | Ear, Nose & Throat Care | BBT Healthcare",
    seo_description:
      "Consult an ENT Surgeon at BBT Healthcare, Hebbagodi, Bengaluru for ear pain, sinusitis, tonsillitis, vertigo, allergies, and outpatient ENT procedures.",
    display_order: 9,
    is_featured: true,
    is_active: true,
  },
  {
    id: "dept-urology-kidney",
    slug: "urology-robotic-kidney-transplant",
    name: "Urology & Robotic Kidney Transplant",
    short_name: "Urologist & Robotic Kidney Transplant Surgeons",
    category: "Surgical & Robotic",
    icon_name: "ShieldPlus",
    summary:
      "Subspecialty urological care for kidney stones, prostate and urinary disorders, robotic kidney transplant consultations, and sterile Foley's catheterization.",
    introduction:
      "The Urology & Robotic Kidney Transplant department at BBT Healthcare brings advanced urological and renal-transplant surgical consultation to Hebbagodi. Alongside specialized evaluation for kidney stones, prostate enlargement, and robotic kidney transplantation, our facility provides sterile on-site Foley's catheterization, catheter changes, renal lab panels, and day-care monitoring.",
    treatments: [
      "Kidney and ureteric stone evaluation and surgical planning",
      "Prostate enlargement (BPH) and urinary retention care",
      "Robotic urology & robotic kidney transplant consultations",
      "Sterile Foley's catheterization and scheduled catheter replacement",
      "Post-urological surgery and post-transplant outpatient follow-up",
    ],
    diagnostics: [
      "Renal Function Tests (creatinine, urea, electrolytes) & urine lab tests",
      "PSA and urology-focused blood investigation panels",
      "Day-care observation for urinary retention and acute renal colic relief",
    ],
    conditions: [
      "Kidney stones and recurrent renal colic",
      "Benign Prostatic Hyperplasia (enlarged prostate) & urinary difficulty",
      "Recurrent urinary tract infections (UTIs) & blood in urine",
      "End-stage kidney disease robotic transplant consultation",
      "Acute urinary retention requiring Foley's catheterization",
    ],
    faqs: [
      {
        question:
          "Can patients come to BBT Healthcare specifically for Foley's catheterization or catheter change?",
        answer:
          "Yes. Sterile Foley's catheterization, catheter changes, and bladder care are available as dedicated clinical nursing and urological procedures at BBT Healthcare Hebbagodi.",
      },
      {
        question:
          "What should I bring for a Robotic Kidney Transplant consultation?",
        answer:
          "Please carry your recent kidney function blood reports, dialysis summary (if applicable), imaging scans, and current medication list so our specialist can perform a thorough evaluation.",
      },
    ],
    seo_title:
      "Urologist & Robotic Kidney Transplant Surgeon in Hebbagodi, Bengaluru | BBT Healthcare",
    seo_description:
      "Consult a Urologist & Robotic Kidney Transplant Surgeon at BBT Healthcare, Hebbagodi, Bengaluru for kidney stones, prostate care, transplant guidance, and Foley's catheterization.",
    display_order: 10,
    is_featured: true,
    is_active: true,
  },
];

/**
 * All 13 verified Acute, Day Care, Diagnostic, Nursing & Procedural Facilities
 * explicitly provided by BBT Healthcare, Hebbagodi.
 */
export const VERIFIED_FACILITIES: FacilityItem[] = [
  {
    id: "fac-trauma-care",
    name: "Trauma Care",
    category: "Emergency & Acute Care",
    summary:
      "Prompt initial assessment, bleeding control, wound care, pain relief, and acute stabilisation for accidental, workplace, and orthopedic injuries.",
    details: [
      "Rapid triage and hemodynamic vital monitoring",
      "Wound cleaning, suturing, and splinting coordination",
      "Direct support from Orthopedic, General & Plastic Surgery consultants",
    ],
    icon_name: "ShieldAlert",
    image: "/images/surgical-robotic-suite.jpg",
  },
  {
    id: "fac-minor-ot",
    name: "Minor OT Cases",
    category: "Emergency & Acute Care",
    summary:
      "Dedicated sterile Minor Operation Theatre equipped for outpatient surgical procedures without prolonged hospital stays.",
    details: [
      "Laceration suturing, debridement & precision wound closure",
      "Abscess incision & drainage, cyst and lipoma excisions",
      "Foreign body removal and specialized post-op dressings",
    ],
    icon_name: "Scissors",
    image: "/images/surgical-robotic-suite.jpg",
  },
  {
    id: "fac-premium-daycare",
    name: "Premium Day Care Facility",
    category: "Day Care & Monitoring",
    summary:
      "Calm, private day-care recovery bays designed for short-stay medical treatments, IV therapies, and post-procedure observation.",
    details: [
      "Comfortable electric recovery beds with privacy",
      "Same-day discharge pathways reducing hospital disruption",
      "Dedicated nursing attendance throughout observation",
    ],
    icon_name: "BedDouble",
    image: "/images/daycare-monitoring.jpg",
  },
  {
    id: "fac-tertiary-monitoring",
    name: "Tertiary Care Monitoring in Day Care",
    category: "Day Care & Monitoring",
    summary:
      "Continuous multi-parameter clinical monitoring in our Day Care bays for patients needing close observation of heart rate, ECG, blood pressure, and oxygen saturation.",
    details: [
      "Multi-parameter bedside vitals & continuous SpO2 monitoring",
      "Escalation protocols supervised by medical & nursing clinicians",
      "Seamless support for acute medical and post-Minor OT patients",
    ],
    icon_name: "MonitorHeart",
    image: "/images/daycare-monitoring.jpg",
  },
  {
    id: "fac-premium-opd",
    name: "Premium OPD Experience",
    category: "Day Care & Monitoring",
    summary:
      "Unhurried, appointment-first outpatient suites designed for privacy, minimal waiting, and coordinated diagnostics under one roof.",
    details: [
      "Calm, sunlit reception lounge with streamlined check-in",
      "Private consultation rooms across 10 specialist departments",
      "Integrated lab, ECG, nursing, and pharmacy workflow",
    ],
    icon_name: "Building2",
    image: "/images/premium-opd.jpg",
  },
  {
    id: "fac-blood-lab",
    name: "Blood Investigation Facility",
    category: "Diagnostics & Support",
    summary:
      "In-house sample collection and clinical blood investigation services supporting prompt diagnosis across every department.",
    details: [
      "Routine hematology, biochemistry, diabetes, thyroid & lipid panels",
      "Renal, liver, infection & pre-operative blood workups",
      "Hygienic phlebotomy with swift reporting to consulting doctors",
    ],
    icon_name: "TestTubes",
    image: "/images/diagnostics-lab-ecg.jpg",
  },
  {
    id: "fac-ecg",
    name: "ECG",
    category: "Diagnostics & Support",
    summary:
      "On-site resting 12-lead Electrocardiography (ECG) testing for rapid heart rhythm assessment, chest discomfort triage, and pre-operative clearance.",
    details: [
      "Immediate tracing available for Cardiologist & Internal Medicine review",
      "Pre-anesthetic and preventive cardiac screening support",
      "Performed by trained clinical staff in a private diagnostic bay",
    ],
    icon_name: "Activity",
    image: "/images/diagnostics-lab-ecg.jpg",
  },
  {
    id: "fac-pharmacy",
    name: "Pharmacy",
    category: "Diagnostics & Support",
    summary:
      "In-house pharmacy dispensing prescribed acute, chronic, pediatric, and post-procedure medications immediately after consultation.",
    details: [
      "Quality-verified prescription medicines and surgical consumables",
      "Clear dosage guidance at checkout",
      "Saves patients extra trips across Hebbagodi after an OPD visit",
    ],
    icon_name: "Pill",
  },
  {
    id: "fac-nursing",
    name: "Nursing Service",
    category: "Diagnostics & Support",
    summary:
      "Trained clinical nursing service for injections, IV infusions, sterile wound dressings, vitals tracking, and attentive day-care assistance.",
    details: [
      "IV/IM injections, cannulation & prescribed infusions",
      "Sterile surgical wound dressings and suture removal",
      "Compassionate bedside care across OPD and Day Care",
    ],
    icon_name: "HeartHandshake",
  },
  {
    id: "fac-oxygen-therapy",
    name: "Oxygen Therapy",
    category: "Clinical Procedures",
    summary:
      "Controlled medical oxygen administration with continuous pulse oximetry for patients experiencing shortness of breath or low oxygen saturation.",
    details: [
      "Titrated oxygen delivery via nasal cannula or face mask",
      "Continuous SpO2 and respiratory rate monitoring",
      "Available within our acute stabilisation and Day Care bays",
    ],
    icon_name: "Wind",
  },
  {
    id: "fac-nebulization-oxygen",
    name: "Nebulization with Oxygen Therapy",
    category: "Clinical Procedures",
    summary:
      "Oxygen-driven nebulization for rapid bronchodilation and airway relief in asthma, COPD, bronchitis, and pediatric wheezing.",
    details: [
      "Oxygen-powered nebulization for enhanced respiratory safety",
      "Suitable for both pediatric and adult acute wheezing episodes",
      "Supervised pre- and post-treatment chest and SpO2 checks",
    ],
    icon_name: "Cloud",
  },
  {
    id: "fac-gastric-lavage",
    name: "Gastric Lavage",
    category: "Clinical Procedures",
    summary:
      "Clinically supervised gastric lavage procedure performed under strict medical indication and monitoring within our acute care setting.",
    details: [
      "Performed strictly under physician evaluation and airway-safe protocols",
      "Supported by continuous vital sign and tertiary day-care monitoring",
      "Rapid escalation pathway if inpatient ICU transfer is clinically required",
    ],
    icon_name: "ShieldCheck",
  },
  {
    id: "fac-foleys-catheterization",
    name: "Foley's Catheterization",
    category: "Clinical Procedures",
    summary:
      "Aseptic urethral catheter insertion, scheduled catheter replacement, and bladder care performed gently by experienced clinicians.",
    details: [
      "Strict sterile technique to minimize urinary tract infection risk",
      "Care for acute urinary retention, elderly & post-operative patients",
      "Backed by our Urology specialist team for complex catheter care",
    ],
    icon_name: "Droplets",
  },
];

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "BBT Healthcare Reception, Hebbagodi",
    category: "Reception & OPD",
    caption:
      "Warm, welcoming front reception desk at Opp. GM Infinity, Thirupalya Main Rd, Neotown, Electronic City, Hebbagodi.",
    image_url: "/images/bbt-reception.jpg",
    display_order: 1,
    is_active: true,
  },
  {
    id: "gal-2",
    title: "Premium OPD Consultation Lounge",
    category: "Premium OPD",
    caption:
      "Sunlit reception lounge and private specialist consultation suites with streamlined check-in.",
    image_url: "/images/premium-opd.jpg",
    display_order: 2,
    is_active: true,
  },
  {
    id: "gal-3",
    title: "Observation Ward & Tertiary Monitoring Bay",
    category: "Day Care",
    caption:
      "Dedicated observation and day-care ward equipped with multi-parameter patient monitoring and privacy bays.",
    image_url: "/images/bbt-observation-ward.jpg",
    display_order: 3,
    is_active: true,
  },
  {
    id: "gal-4",
    title: "Minor OT & Minimally Invasive Surgical Suite",
    category: "Surgical & OT",
    caption:
      "Sterile clinical environment for Minor OT procedures and specialist surgical care pathways.",
    image_url: "/images/surgical-robotic-suite.jpg",
    display_order: 4,
    is_active: true,
  },
  {
    id: "gal-5",
    title: "Blood Investigation Lab & ECG Suite",
    category: "Diagnostics",
    caption:
      "In-house clinical pathology workstation and resting 12-lead ECG diagnostic station.",
    image_url: "/images/diagnostics-lab-ecg.jpg",
    display_order: 5,
    is_active: true,
  },
  {
    id: "gal-6",
    title: "BBT Pharma — Chemist, Cosmetics & Drugs",
    category: "Pharmacy",
    caption:
      "On-site pharmacy offering quality medicines, cosmetics, and Free Medicine Delivery across Neo Town & Electronic City Phase 1.",
    image_url: "/images/bbt-pharma.jpg",
    display_order: 6,
    is_active: true,
  },
];

export const DEFAULT_TIME_SLOTS = [
  { slot_time: "09:00", slot_label: "09:00 AM" },
  { slot_time: "09:30", slot_label: "09:30 AM" },
  { slot_time: "10:00", slot_label: "10:00 AM" },
  { slot_time: "10:30", slot_label: "10:30 AM" },
  { slot_time: "11:00", slot_label: "11:00 AM" },
  { slot_time: "11:30", slot_label: "11:30 AM" },
  { slot_time: "12:00", slot_label: "12:00 PM" },
  { slot_time: "12:30", slot_label: "12:30 PM" },
  { slot_time: "15:00", slot_label: "03:00 PM" },
  { slot_time: "15:30", slot_label: "03:30 PM" },
  { slot_time: "16:00", slot_label: "04:00 PM" },
  { slot_time: "16:30", slot_label: "04:30 PM" },
  { slot_time: "17:00", slot_label: "05:00 PM" },
  { slot_time: "17:30", slot_label: "05:30 PM" },
  { slot_time: "18:00", slot_label: "06:00 PM" },
  { slot_time: "18:30", slot_label: "06:30 PM" },
  { slot_time: "19:00", slot_label: "07:00 PM" },
  { slot_time: "19:30", slot_label: "07:30 PM" },
  { slot_time: "20:00", slot_label: "08:00 PM" },
  { slot_time: "20:30", slot_label: "08:30 PM" },
];

export const GENERAL_FAQS = [
  {
    category: "Appointments & OPD",
    question: "How do I book an appointment at BBT Healthcare in Hebbagodi?",
    answer:
      "You can book online anytime through our Appointment Booking page by selecting your speciality, preferred date, and available time slot. Once submitted, you receive an instant booking reference number and our desk confirms your slot.",
  },
  {
    category: "Appointments & OPD",
    question: "What makes the Premium OPD Experience different?",
    answer:
      "Our Premium OPD Experience focuses on structured appointment slots, calm waiting areas, private consultation suites, and seamless on-site access to blood investigations, ECG, nursing services, and our pharmacy in a single visit.",
  },
  {
    category: "Specialities & Surgery",
    question:
      "Which surgical and specialist consultations are available at BBT Healthcare?",
    answer:
      "BBT Healthcare Hebbagodi offers 10 core clinical and surgical specialities: General Physician, Pediatrics, General Laparoscopic & Robotic Surgery, Gynecology & Obstetrics, Plastic Surgery, Orthopedics, Internal Medicine, Cardiology, ENT Surgery, and Urology & Robotic Kidney Transplant.",
  },
  {
    category: "Day Care & Trauma",
    question:
      "What is the difference between routine appointments and Trauma Care / Urgent Care?",
    answer:
      "Online appointment booking is designed for planned OPD consultations, follow-ups, and scheduled procedures. For acute injuries, trauma stabilisation, sudden breathing difficulty, or urgent clinical procedures, please contact our hospital directly by phone—and for life-threatening emergencies (such as severe chest pain, stroke symptoms, or major trauma), dial 108 or go directly to the nearest 24/7 emergency casualty.",
  },
  {
    category: "Day Care & Trauma",
    question:
      "What procedures and monitoring are available in the Premium Day Care Facility?",
    answer:
      "Our Premium Day Care Facility supports Tertiary Care Monitoring (continuous vital signs, ECG, and SpO2), Minor OT cases, IV infusions, Oxygen Therapy, Nebulization with Oxygen Therapy, Gastric Lavage under physician supervision, and sterile Foley's Catheterization.",
  },
  {
    category: "Diagnostics & Pharmacy",
    question: "Are blood tests, ECG, and pharmacy services available on-site?",
    answer:
      "Yes. BBT Healthcare Hebbagodi has an in-house Blood Investigation Facility, resting 12-lead ECG, Nursing Services, and an In-House Pharmacy so most outpatient care is completed without leaving the centre.",
  },
  {
    category: "Location & Access",
    question:
      "Which areas around Bengaluru does BBT Healthcare Hebbagodi serve?",
    answer:
      "Located in Hebbagodi along the Hosur Road corridor, BBT Healthcare is conveniently accessible for residents and professionals in Hebbagodi, Electronic City Phase 1 & 2, Bommasandra, Kammasandra, Chandapura, Thirupalya, and Veerasandra.",
  },
];

export function formatPhoneHref(phone?: string): string | null {
  if (!phone) return null;
  const cleaned = phone.replace(/[^\d+]/g, "");
  if (cleaned.length < 7) return null;
  return `tel:${cleaned}`;
}

export function formatWhatsAppHref(
  whatsappNumber?: string,
  text?: string
): string | null {
  if (!whatsappNumber) return null;
  const digits = whatsappNumber.replace(/\D/g, "");
  if (digits.length < 10) return null;
  const encoded = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${digits}${encoded}`;
}
