export const iimsData = {
  name: 'Indian Institute of Metabolic Sciences',
  shortName: 'IIMS',
  tagline: 'Evidence-driven metabolic care, precision diagnostics, and integrated clinical support.',
  logo: '/images/iims-logo.png',
  heroImage: '/images/hero.jpg',
  aboutImage: '/images/about.jpg',
  contactImage: '/images/campus.jpg',
  phone: '+91 00000 00000',
  email: 'info@iimshealthcare.example',
  address: 'Nashik, Maharashtra, India',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61568548634982',
    instagram: 'https://www.instagram.com/iims_baner/',
    youtube: 'https://www.youtube.com/@IIMS-Baner',
  },
  hours: '24/7 Emergency & Clinical Services',
  stats: [
    { value: '200+', label: 'Hospital Beds' },
    { value: '6', label: 'Healthcare Units' },
    { value: '10', label: 'Core Facilities' },
    { value: '24/7', label: 'Emergency & Pharmacy' },
  ],
  team: [
    {
      id: 'doc-1',
      name: 'Dr. Placeholder Name, MD, DM',
      role: 'Director & Senior Consultant — Metabolic Sciences',
      bio: 'Placeholder biography for clinical leadership, metabolic disorders, and multidisciplinary patient care.',
      image: '/images/team/doctor-1.jpg',
    },
    {
      id: 'doc-2',
      name: 'Dr. Placeholder Name, MD',
      role: 'Head of Diagnostics & Pathology',
      bio: 'Placeholder biography for diagnostic precision, laboratory standards, and imaging coordination.',
      image: '/images/team/doctor-2.jpg',
    },
    {
      id: 'doc-3',
      name: 'Dr. Placeholder Name, MS / DNB',
      role: 'Senior Consultant — Surgery & Critical Care',
      bio: 'Placeholder biography for inpatient care, surgical coordination, and emergency response.',
      image: '/images/team/doctor-3.jpg',
    },
  ],
};

export const healthcareUnits = [
  {
    slug: 'emergency-service',
    title: '24x7 Emergency Service',
    badge: 'Round-the-Clock Emergency Care',
    summary: 'Immediate triage, stabilization, and continuous emergency response.',
    details:
      'Our 24x7 Emergency Service handles acute medical and trauma cases with rapid clinical assessment, resuscitation support, and round-the-clock care coordination.',
    highlights: [
      '24x7 emergency medical and nursing coverage',
      'Immediate triage and acute stabilization',
      'Direct coordination with lab, pharmacy, and inpatient care',
    ],
  },
  {
    slug: 'diagnostic-pathology-lab',
    title: 'Diagnostic & Pathology Lab',
    badge: 'Laboratory & Diagnostic Testing',
    summary: 'Accurate clinical pathology, blood investigations, and diagnostic testing.',
    details:
      'The Diagnostic & Pathology Lab supports physicians with timely, reliable laboratory and diagnostic reports to aid accurate clinical decisions and treatment monitoring.',
    highlights: [
      'Routine and specialized pathology investigations',
      'Standardized sample handling and quality checks',
      'Timely reporting for OPD, IPD, and emergency care',
    ],
  },
  {
    slug: 'physiotherapy-department',
    title: 'Physiotherapy Department',
    badge: 'Rehabilitation & Mobility Care',
    summary: 'Targeted physical therapy for recovery, pain relief, and movement.',
    details:
      'The Physiotherapy Department provides structured rehabilitation plans to restore mobility, strength, and daily function after illness, injury, or surgery.',
    highlights: [
      'Individualized mobility and exercise therapy',
      'Post-surgical and musculoskeletal recovery support',
      'Guided pain and stiffness management',
    ],
  },
  {
    slug: 'pharmacy-24x7',
    title: '24x7 Pharmacy',
    badge: 'Round-the-Clock Dispensary',
    summary: 'Continuous access to essential medicines and healthcare supplies.',
    details:
      'Our 24x7 Pharmacy operates day and night to ensure patients and caregivers have timely access to prescribed medications and essential clinical supplies.',
    highlights: [
      'Open 24x7 for emergency and routine prescriptions',
      'Organized stock of essential and metabolic care medicines',
      'Clear guidance on prescribed medication schedules',
    ],
  },
  {
    slug: 'surgery-department',
    title: 'Surgery Department',
    badge: 'Surgical Care & Procedures',
    summary: 'Planned and emergency surgical care with structured pre- and post-op support.',
    details:
      'The Surgery Department delivers surgical evaluation, operative care, and post-procedure recovery with a focus on safety, hygiene, and patient comfort.',
    highlights: [
      'Surgical consultation and pre-operative assessment',
      'Safe operative and post-operative care protocols',
      'Coordinated recovery and follow-up guidance',
    ],
  },
  {
    slug: 'medicine-department',
    title: 'Medicine Department',
    badge: 'Internal & Metabolic Medicine',
    summary: 'Comprehensive diagnosis and ongoing management of medical and metabolic conditions.',
    details:
      'The Medicine Department focuses on internal medicine, preventive care, and long-term management of metabolic and chronic health conditions.',
    highlights: [
      'Thorough clinical evaluation and medical management',
      'Ongoing care for metabolic and lifestyle conditions',
      'Preventive health guidance and regular follow-ups',
    ],
  },
];

export const facilityCategories = [
  { id: 'all', title: 'All Facilities' },
  { id: 'diagnostics-imaging', title: 'Diagnostics & Imaging' },
  { id: 'clinical-support', title: 'Clinical & Emergency Support' },
  { id: 'campus-academics', title: 'Campus & Academics' },
];

export const facilities = [
  {
    slug: 'diagnostics',
    categoryId: 'diagnostics-imaging',
    category: 'Diagnostics & Imaging',
    badge: 'Diagnostic Equipment & Testing',
    title: 'Diagnostics',
    description:
      'Equipped with advanced tools including digital X-ray, ECG, ECHO, TMT, EEG, EMG, and endoscopy, ensuring precise diagnostics.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=diagnostics',
    image: '/images/mamta.png',
    highlights: [
      'Digital X-ray, ECG, ECHO, and TMT evaluations',
      'Neuro-diagnostic EEG and EMG testing',
      'Endoscopy support for timely clinical clarity',
    ],
  },
  {
    slug: 'pathology-histopathology',
    categoryId: 'diagnostics-imaging',
    category: 'Diagnostics & Imaging',
    badge: 'Laboratory & Tissue Analysis',
    title: 'Pathology & Histopathology',
    description:
      'Offers comprehensive pathology services and detailed histopathological analysis for accurate diagnoses.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=pathology-histopathology',
    image: '/images/mamta.png',
    highlights: [
      'Routine and specialized clinical pathology testing',
      'Detailed histopathological evaluation',
      'Consistent quality checks and timely reporting',
    ],
  },
  {
    slug: 'radiology',
    categoryId: 'diagnostics-imaging',
    category: 'Diagnostics & Imaging',
    badge: 'Medical Imaging',
    title: 'Radiology',
    description:
      'Features cutting-edge imaging technology for detailed diagnostic imaging.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=radiology',
    image: '/images/mamta.png',
    highlights: [
      'High-resolution diagnostic imaging workflows',
      'Supports acute, inpatient, and outpatient evaluations',
      'Coordinated reporting with consulting clinicians',
    ],
  },
  {
    slug: 'telemedicine',
    categoryId: 'clinical-support',
    category: 'Clinical & Emergency Support',
    badge: 'Remote Clinical Consultations',
    title: 'Telemedicine',
    description:
      'Provides remote consultation and healthcare services, ensuring accessibility and convenience.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=telemedicine',
    image: '/images/mamta.png',
    highlights: [
      'Convenient remote medical consultations and follow-ups',
      'Broadens care access for distant or mobility-limited patients',
      'Streamlined guidance and care continuity',
    ],
  },
  {
    slug: 'cssd',
    categoryId: 'clinical-support',
    category: 'Clinical & Emergency Support',
    badge: 'Sterilization & Infection Control',
    title: 'CSSD (Central Sterile Services Department)',
    description:
      'Ensures rigorous sterilization and infection control for all medical instruments.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=cssd',
    image: '/images/mamta.png',
    highlights: [
      'Standardized decontamination and sterilization cycles',
      'Strict infection prevention and safety protocols',
      'Reliable sterile supply for procedures and wards',
    ],
  },
  {
    slug: 'ambulance-services',
    categoryId: 'clinical-support',
    category: 'Clinical & Emergency Support',
    badge: '24x7 Medical Transport',
    title: 'Ambulance Services',
    description:
      'Available round-the-clock for prompt and efficient medical transportation.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=ambulance-services',
    image: '/images/mamta.png',
    highlights: [
      '24x7 availability for urgent patient transport',
      'Prompt dispatch and hospital transfer coordination',
      'Equipped for safe, responsive transit',
    ],
  },
  {
    slug: 'biomedical-department',
    categoryId: 'clinical-support',
    category: 'Clinical & Emergency Support',
    badge: 'Equipment Maintenance & Calibration',
    title: 'Biomedical Department',
    description:
      'Maintains high-quality medical equipment for safe and effective care.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=biomedical-department',
    image: '/images/mamta.png',
    highlights: [
      'Preventive maintenance and safety verification',
      'Rapid technical support for clinical devices',
      'Uptime reliability across units and diagnostics',
    ],
  },
  {
    slug: 'pharmacy',
    categoryId: 'clinical-support',
    category: 'Clinical & Emergency Support',
    badge: 'Medication & Care Supplies',
    title: 'Pharmacy',
    description:
      'Offers a wide range of medications and healthcare products, ensuring the availability of essential drugs.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=pharmacy',
    image: '/images/mamta.png',
    highlights: [
      'Broad inventory of essential medicines and supplies',
      'Organized dispensing for prescribed regimens',
      'Support for inpatient and outpatient needs',
    ],
  },
  {
    slug: 'cafeteria',
    categoryId: 'campus-academics',
    category: 'Campus & Academics',
    badge: 'Hygienic Dining & Refreshments',
    title: 'Cafeteria',
    description:
      'Provides nutritious meals and refreshments in a hygienic environment for patients, visitors, and staff.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=cafeteria',
    image: '/images/mamta.png',
    highlights: [
      'Nutritious meals and wholesome refreshments',
      'Clean, hygienic dining space on campus',
      'Accessible for patients, visitors, and staff',
    ],
  },
  {
    slug: 'library-teaching-rooms',
    categoryId: 'campus-academics',
    category: 'Campus & Academics',
    badge: 'Medical Literature & Academic Spaces',
    title: 'Library & Teaching Rooms',
    description:
      'A rich resource for medical literature and professional development, supporting continuous medical learning.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=library-teaching-rooms',
    image: '/images/mamta.png',
    highlights: [
      'Medical reference texts, journals, and study resources',
      'Dedicated teaching and discussion spaces',
      'Supports ongoing clinical learning and training',
    ],
  },
];