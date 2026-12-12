export const iimsData = {
  name: 'Indian Institute of Metabolic Sciences',
  shortName: 'IIMS',
  tagline: 'Evidence-driven metabolic care, precision diagnostics, and integrated clinical support.',
  logo: '/images/iims-logo.png',
  heroImage: '/images/hero.svg',
  aboutImage: '/images/placeholder.svg',
  contactImage: '/images/placeholder.svg',
  phone: '+91 00000 00000',
  email: 'info@iimshealthcare.example',
  address: 'Baner, Pune, Maharashtra, India',
  hours: '24/7 Emergency & Clinical Services',
  stats: [
    { value: '200+', label: 'Hospital Beds' },
    { value: '10', label: 'Core Facilities' },
    { value: '24/7', label: 'Emergency & Ambulance' },
    { value: '100%', label: 'Quality & Hygiene Focus' },
  ],
  team: [
    {
      id: 'doc-1',
      name: 'Dr. Placeholder Name, MD, DM',
      role: 'Director & Senior Consultant — Metabolic Sciences',
      bio: 'Placeholder biography for clinical leadership, metabolic disorders, and multidisciplinary patient care.',
      image: '/images/doctor.svg',
    },
    {
      id: 'doc-2',
      name: 'Dr. Placeholder Name, MD',
      role: 'Head of Diagnostics & Pathology',
      bio: 'Placeholder biography for diagnostic precision, laboratory standards, and imaging coordination.',
      image: '/images/doctor.svg',
    },
    {
      id: 'doc-3',
      name: 'Dr. Placeholder Name, MS / DNB',
      role: 'Senior Consultant — Critical & Acute Care',
      bio: 'Placeholder biography for inpatient care, emergency response, and clinical governance.',
      image: '/images/doctor.svg',
    },
  ],
};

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
    title: 'Diagnostics',
    description:
      'Equipped with advanced tools including digital X-ray, ECG, ECHO, TMT, EEG, EMG, and endoscopy, ensuring precise diagnostics.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=diagnostics',
    image: '/images/placeholder.svg',
  },
  {
    slug: 'pathology-histopathology',
    categoryId: 'diagnostics-imaging',
    category: 'Diagnostics & Imaging',
    title: 'Pathology & Histopathology',
    description:
      'Offers comprehensive pathology services and detailed histopathological analysis for accurate diagnoses.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=pathology-histopathology',
    image: '/images/placeholder.svg',
  },
  {
    slug: 'radiology',
    categoryId: 'diagnostics-imaging',
    category: 'Diagnostics & Imaging',
    title: 'Radiology',
    description:
      'Features cutting-edge imaging technology for detailed diagnostic imaging.',
    ctaLabel: null,
    ctaHref: null,
    image: '/images/placeholder.svg',
  },
  {
    slug: 'telemedicine',
    categoryId: 'clinical-support',
    category: 'Clinical & Emergency Support',
    title: 'Telemedicine',
    description:
      'Provides remote consultation and healthcare services, ensuring accessibility and convenience.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=telemedicine',
    image: '/images/placeholder.svg',
  },
  {
    slug: 'cssd',
    categoryId: 'clinical-support',
    category: 'Clinical & Emergency Support',
    title: 'CSSD (Central Sterile Services Department)',
    description:
      'Ensures rigorous sterilization and infection control for all medical instruments.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=cssd',
    image: '/images/placeholder.svg',
  },
  {
    slug: 'ambulance-services',
    categoryId: 'clinical-support',
    category: 'Clinical & Emergency Support',
    title: 'Ambulance Services',
    description:
      'Available round-the-clock for prompt and efficient medical transportation.',
    ctaLabel: null,
    ctaHref: null,
    image: '/images/placeholder.svg',
  },
  {
    slug: 'biomedical-department',
    categoryId: 'clinical-support',
    category: 'Clinical & Emergency Support',
    title: 'Biomedical Department',
    description:
      'Maintains high-quality medical equipment for safe and effective care.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=biomedical-department',
    image: '/images/placeholder.svg',
  },
  {
    slug: 'pharmacy',
    categoryId: 'clinical-support',
    category: 'Clinical & Emergency Support',
    title: 'Pharmacy',
    description:
      'Offers a wide range of medications and healthcare products, ensuring the availability of essential drugs.',
    ctaLabel: 'Get in touch',
    ctaHref: '/contact?facility=pharmacy',
    image: '/images/placeholder.svg',
  },
  {
    slug: 'cafeteria',
    categoryId: 'campus-academics',
    category: 'Campus & Academics',
    title: 'Cafeteria',
    description:
      'Nutritious dining and refreshment space for visitors, patients, and hospital staff.',
    ctaLabel: null,
    ctaHref: null,
    image: '/images/placeholder.svg',
  },
  {
    slug: 'library-teaching-rooms',
    categoryId: 'campus-academics',
    category: 'Campus & Academics',
    title: 'Library & Teaching Rooms',
    description:
      'A rich resource for medical literature and professional development, supporting continuous medical learning.',
    ctaLabel: null,
    ctaHref: null,
    image: '/images/placeholder.svg',
  },
];