/**
 * Clinic details and navigation.
 * TODO(content): replace every value below with the real clinic details.
 * These are made-up placeholders so the site can be built and reviewed.
 */

export const SITE = {
  name: 'Hampton Dental',
  tagline: 'Calm, careful dentistry in the heart of Hampton.',
  description:
    'A friendly dental practice offering check-ups, hygiene, cosmetic treatment, Invisalign and same-day emergency care. Now accepting new patients.',
  url: 'https://hamptondental.example',
  locale: 'en-GB',
  phone: '01234 567 890',
  phoneHref: 'tel:+441234567890',
  email: 'hello@hamptondental.example',
  address: {
    line1: '14 Riverside Parade',
    line2: 'Hampton',
    postcode: 'TW12 2AB',
  },
  hours: [
    { days: 'Monday – Thursday', time: '8:00 – 18:00' },
    { days: 'Friday', time: '8:00 – 17:00' },
    { days: 'Saturday', time: '9:00 – 13:00' },
    { days: 'Sunday', time: 'Closed' },
  ],
  social: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'Facebook', href: 'https://facebook.com/' },
  ],
} as const;

/** Where "Book a visit" points until the booking step is built (CLAUDE.md §0). */
export const BOOK_HREF = '/contact';

export type NavChild = { label: string; href: string; description?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const NAV: NavItem[] = [
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Check-ups & Hygiene', href: '/services/check-ups-and-hygiene', description: 'Routine care that keeps problems small.' },
      { label: 'Cosmetic Dentistry', href: '/services/cosmetic-dentistry', description: 'Whitening, veneers and bonding.' },
      { label: 'Invisalign & Braces', href: '/services/invisalign-and-braces', description: 'Straightening for adults and teens.' },
      { label: 'Dental Implants', href: '/services/dental-implants', description: 'Replacing missing teeth for good.' },
      { label: 'Emergency Care', href: '/emergency', description: 'Same-day relief when it hurts.' },
      { label: 'View all services', href: '/services' },
    ],
  },
  {
    label: 'Patients',
    href: '/new-patients',
    children: [
      { label: 'New Patients', href: '/new-patients', description: 'What your first visit looks like.' },
      { label: 'Insurance & Billing', href: '/insurance', description: 'Plans we accept and what things cost.' },
      { label: 'FAQ', href: '/faq', description: 'Answers to the usual questions.' },
    ],
  },
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'About the practice', href: '/about', description: 'Who we are and how we work.' },
      { label: 'Our Team', href: '/team', description: 'Meet the dentists and hygienists.' },
    ],
  },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Services',
    links: [
      { label: 'Check-ups & Hygiene', href: '/services/check-ups-and-hygiene' },
      { label: 'Cosmetic Dentistry', href: '/services/cosmetic-dentistry' },
      { label: 'Invisalign & Braces', href: '/services/invisalign-and-braces' },
      { label: 'Dental Implants', href: '/services/dental-implants' },
      { label: 'All services', href: '/services' },
    ],
  },
  {
    title: 'Patients',
    links: [
      { label: 'New Patients', href: '/new-patients' },
      { label: 'Insurance & Billing', href: '/insurance' },
      { label: 'Emergency Care', href: '/emergency' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
  {
    title: 'Clinic',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Our Team', href: '/team' },
      { label: 'Search', href: '/search' },
    ],
  },
] as const;
