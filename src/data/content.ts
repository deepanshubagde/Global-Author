export const MEDIA_ASSETS = {
  heroBook: '/src/assets/images/hero_hardcover_book_1798184493301.jpg',
  emotionalDesk: '/src/assets/images/emotional_desk_detail_1798184492985.jpg',
  bookFormats: '/src/assets/images/book_formats_showcase_1798184493571.jpg',
  authorPortrait: '/src/assets/images/published_author_portrait_1798184496360.jpg',
  closingBook: '/src/assets/images/final_closing_book_1798184494825.jpg',
} as const;

export type EmotionalIconKey = 'book' | 'globe' | 'crown';

export const EMOTIONAL_HIGHLIGHTS: {
  icon: EmotionalIconKey;
  title: string;
  note: string;
}[] = [
  {
    icon: 'book',
    title: 'Your Knowledge',
    note: 'A lasting, tangible book.',
  },
  {
    icon: 'globe',
    title: 'Your Voice',
    note: 'Shared across 150+ countries.',
  },
  {
    icon: 'crown',
    title: 'Your Legacy',
    note: 'Your name on the cover.',
  },
];

export type ServiceIconKey = 'strategy' | 'writing' | 'editing' | 'publishing';

export const CORE_SERVICES: {
  icon: ServiceIconKey;
  title: string;
  description: string;
}[] = [
  {
    icon: 'strategy',
    title: 'Concept & Strategy',
    description: 'Topic, audience and clear book structure.',
  },
  {
    icon: 'writing',
    title: 'Complete Writing',
    description: 'Ideas shaped into compelling chapters.',
  },
  {
    icon: 'editing',
    title: 'Editing & Design',
    description: 'Refined, proofread and print-ready.',
  },
  {
    icon: 'publishing',
    title: 'Global Publishing',
    description: 'ISBNs, formats and worldwide reach.',
  },
];

export type JourneyIconKey =
  | 'conversation'
  | 'compass'
  | 'chapters'
  | 'writing'
  | 'refinement'
  | 'isbn'
  | 'global'
  | 'crown';

export const AUTHOR_JOURNEY_STEPS: {
  icon: JourneyIconKey;
  title: string;
  description: string;
}[] = [
  {
    icon: 'conversation',
    title: 'Discovery Call',
    description: 'Share your vision and book goals.',
  },
  {
    icon: 'compass',
    title: 'Topic Positioning',
    description: 'Define subject, reader and angle.',
  },
  {
    icon: 'chapters',
    title: 'Chapter Roadmap',
    description: 'Structured outline from start to finish.',
  },
  {
    icon: 'writing',
    title: 'Writing & Ghostwriting',
    description: 'Guided writing or ghostwriting on demand.',
  },
  {
    icon: 'refinement',
    title: 'Editing & Formatting',
    description: 'Polished in your authentic voice.',
  },
  {
    icon: 'isbn',
    title: 'ISBN & Cover Ready',
    description: 'Both ISBNs and formats prepared.',
  },
  {
    icon: 'global',
    title: 'Global Release',
    description: 'Amazon, Flipkart and 150+ countries.',
  },
  {
    icon: 'crown',
    title: 'Launch & Certificate',
    description: 'Author benefits and promotion guidance.',
  },
];

export const DISTRIBUTION_STATS = [
  { value: '150+', label: 'Countries' },
  { value: '30,000+', label: 'Online Stores' },
  { value: 'Global', label: 'Distribution' },
  { value: 'Kindle', label: 'eBook Ready' },
] as const;

export type CountryCode =
  | 'IN'
  | 'US'
  | 'GB'
  | 'CA'
  | 'AU'
  | 'DE'
  | 'FR'
  | 'ES'
  | 'JP';

export const MARKET_COUNTRIES: { code: CountryCode; name: string }[] = [
  { code: 'IN', name: 'India' },
  { code: 'US', name: 'USA' },
  { code: 'GB', name: 'UK' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'ES', name: 'Spain' },
  { code: 'JP', name: 'Japan' },
];

export const BOOK_FORMATS = [
  {
    id: 'paperback',
    label: 'Paperback',
    tag: 'Print Edition',
    description: 'Crisp matte print edition built for everyday readers and events.',
  },
  {
    id: 'hardcover',
    label: 'Hardcover',
    tag: 'Collector Edition',
    description: 'Prestigious hardcase binding for gifting and executive presence.',
  },
  {
    id: 'ebook',
    label: 'eBook',
    tag: 'Digital Edition',
    description: 'Seamless Kindle and international digital storefront release.',
  },
] as const;

export const AUTHOR_BENEFITS = [
  {
    stat: '80%',
    title: 'Author Profit Share',
    description: 'On sales, as per publishing terms.',
  },
  {
    stat: '2',
    title: 'Free Author Copies',
    description: 'Complimentary paperbacks on release.',
  },
  {
    stat: '20%',
    title: 'First-Order Discount',
    description: 'Off your first personal copy order.',
  },
  {
    stat: '∞',
    title: 'Unlimited Inventory',
    description: 'Managed smoothly, always in stock.',
  },
] as const;

export type SupportIconKey = 'megaphone' | 'user' | 'compass' | 'award' | 'globe';

export const AUTHOR_SUPPORT_ITEMS: {
  icon: SupportIconKey;
  label: string;
}[] = [
  { icon: 'megaphone', label: 'Book Marketing Guidance' },
  { icon: 'user', label: 'Author Positioning' },
  { icon: 'compass', label: 'Publishing Guidance' },
  { icon: 'award', label: 'Official Author Certificate' },
  { icon: 'globe', label: 'Promotion Strategy' },
];

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    slot: 'Author Story 01',
    category: 'Business & Leadership',
    prompt: 'Reserved for an upcoming verified author story.',
  },
  {
    slot: 'Author Story 02',
    category: 'Executive & Advisory',
    prompt: 'Reserved for an upcoming verified author story.',
  },
  {
    slot: 'Author Story 03',
    category: 'Coaching & Speaking',
    prompt: 'Reserved for an upcoming verified author story.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'Do I need to have a completed manuscript?',
    answer:
      'No. You can begin with just an idea. We help you develop the concept, structure and manuscript.',
  },
  {
    question: 'Can you help me write the entire book?',
    answer:
      'Yes. We provide complete book-writing assistance and can also arrange ghostwriting on demand.',
  },
  {
    question: 'Can I publish a book without writing it myself?',
    answer:
      'Yes. You can discuss our ghostwriting option during your consultation.',
  },
  {
    question: 'Where will my book be available?',
    answer:
      'Our publishing and distribution service supports Amazon, Flipkart and major international distribution channels across 150+ countries.',
  },
  {
    question: 'Will I receive an ISBN?',
    answer:
      'Two official ISBN numbers are included for print and digital cataloguing.',
  },
  {
    question: 'Which book formats are available?',
    answer: 'Paperback, hardcover and eBook.',
  },
  {
    question: 'Will I receive physical copies?',
    answer:
      'Two complimentary paperback author copies are included following successful publication.',
  },
  {
    question: 'How does the pricing work?',
    answer:
      'We follow a transparent one-time fee structure with zero renewal charges. Discuss the applicable package and scope during your free consultation.',
  },
  {
    question: 'Will you help me promote my book?',
    answer:
      'Yes. We also provide guidance on marketing and promoting your published book.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Simply book a free consultation. Our publishing consultant will discuss your idea and explain the next steps.',
  },
] as const;

export const CONSULTANT_CONTACT = {
  role: 'Publishing Consultant',
  name: 'Chakshu Koche',
  displayPhone: '+91 8087616030',
  telHref: 'tel:+918087616030',
  whatsappHref: 'https://wa.me/918087616030',
} as const;
