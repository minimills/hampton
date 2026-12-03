/**
 * Home page content and switches.
 * TODO(content): all copy here is placeholder until the real content lands.
 * Editable without touching any component.
 */

export const HOME_FEATURES = {
  /** Set false to drop the full-bleed photo testimonial band entirely. */
  photoTestimonial: true,
} as const;

/** Plans we direct-bill. Shown as a looping strip. */
export const DIRECT_BILL_PLANS = [
  'Denplan',
  'Bupa Dental',
  'Simplyhealth',
  'Cigna',
  'AXA Health',
  'Vitality',
  'WPA',
  'Aviva',
] as const;

export const PROCESS_STEPS = [
  {
    title: 'Book',
    body: 'Pick a time online or call the practice. Tell us what is bothering you and we will allow the right amount of time.',
  },
  {
    title: 'Visit',
    body: 'A full examination, a clear explanation of what we find, and written costs before any treatment starts.',
  },
  {
    title: 'Follow-up care',
    body: 'We agree a plan at your pace, book what you need, and send a reminder when your next check-up is due.',
  },
] as const;

export const BENTO_TILES = [
  {
    title: 'Evening appointments',
    body: 'Late clinics on Tuesdays and Thursdays, so dentistry fits around work rather than the other way round.',
    featured: true,
  },
  { title: 'Same-day emergencies', body: 'Keep slots free every day for pain and breakages.' },
  { title: 'Anxiety-friendly care', body: 'Longer appointments, clear signals, and no pressure to continue.' },
  { title: 'Family appointments', body: 'Book the whole family back to back in a single trip.' },
] as const;

/** TODO(content): confirm every figure before launch — never publish an invented statistic. */
export const METRICS = [
  { value: '—', label: 'Years caring for Hampton', note: 'TODO(content): confirm the year the practice opened' },
  { value: '—', label: 'Registered patients', note: 'TODO(content): confirm the current patient list size' },
  { value: '—', label: 'Average patient rating', note: 'TODO(content): confirm from the live review platform' },
] as const;

export const TESTIMONIAL = {
  quote:
    'I had put off going to a dentist for years. They explained everything before touching anything, and I left with a plan I actually understood.',
  name: 'TODO(content): patient name',
  context: 'TODO(content): patient context',
} as const;

export type AudienceIcon = 'family' | 'kids' | 'seniors' | 'calm' | 'new' | 'emergency';

export const AUDIENCES: { title: string; body: string; href: string; icon: AudienceIcon }[] = [
  { title: 'Families', body: 'One trip, appointments back to back.', href: '/services', icon: 'family' },
  { title: 'Kids', body: 'Gentle first visits that build good habits.', href: '/services', icon: 'kids' },
  { title: 'Seniors', body: 'Dentures, implants and comfortable care.', href: '/services', icon: 'seniors' },
  { title: 'Nervous patients', body: 'Unhurried appointments, no pressure.', href: '/services', icon: 'calm' },
];

export const AUDIENCES_WIDE: { title: string; body: string; href: string; icon: AudienceIcon }[] = [
  { title: 'New patients', body: 'What to expect at your first visit, and what it costs.', href: '/new-patients', icon: 'new' },
  { title: 'Emergencies', body: 'In pain today? Call us and we will find you a slot.', href: '/emergency', icon: 'emergency' },
];

export const FIRST_VISIT_ROWS = [
  { item: 'A full dental examination', detail: 'Teeth, gums, bite and jaw joints' },
  { item: 'Oral cancer screening', detail: 'Soft-tissue check at every examination' },
  { item: 'X-rays where they are needed', detail: 'Only when they change what we would do' },
  { item: 'A written treatment plan', detail: 'With costs, before anything begins' },
  { item: 'Time to ask questions', detail: 'Appointments are not rushed' },
  { item: 'Direct billing to your plan', detail: 'Where your insurer supports it' },
] as const;
