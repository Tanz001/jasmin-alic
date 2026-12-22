export interface CityPoint {
  name: string;
  lat: number;
  lon: number;
}

export const ORIGIN_CITY: CityPoint = {
  name: 'Bosnia and Herzegovina',
  lat: 43.9,
  lon: 17.7,
};

export const FOUNDER_CITIES: CityPoint[] = [
  { name: 'New York', lat: 40.7128, lon: -74.006 },
  { name: 'Los Angeles', lat: 34.0522, lon: -118.2437 },
  { name: 'Toronto', lat: 43.6532, lon: -79.3832 },
  { name: 'London', lat: 51.5072, lon: -0.1276 },
  { name: 'Lagos', lat: 6.5244, lon: 3.3792 },
  { name: 'Nairobi', lat: -1.2921, lon: 36.8219 },
  { name: 'Dubai', lat: 25.2048, lon: 55.2708 },
  { name: 'Lahore', lat: 31.5204, lon: 74.3587 },
  { name: 'Mumbai', lat: 19.076, lon: 72.8777 },
  { name: 'Singapore', lat: 1.3521, lon: 103.8198 },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
  { name: 'Sao Paulo', lat: -23.5505, lon: -46.6333 },
  { name: 'Mexico City', lat: 19.4326, lon: -99.1332 },
  { name: 'Berlin', lat: 52.52, lon: 13.405 },
  { name: 'Warsaw', lat: 52.2297, lon: 21.0122 },
  { name: 'Istanbul', lat: 41.0082, lon: 28.9784 },
  { name: 'Cairo', lat: 30.0444, lon: 31.2357 },
  { name: 'Jakarta', lat: -6.2088, lon: 106.8456 },
  { name: 'Manila', lat: 14.5995, lon: 120.9842 },
  { name: 'Cape Town', lat: -33.9249, lon: 18.4241 },
  { name: 'Bogota', lat: 4.711, lon: -74.0721 },
  { name: 'Santiago', lat: -33.4489, lon: -70.6693 },
  { name: 'Seoul', lat: 37.5665, lon: 126.978 },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
  { name: 'Dhaka', lat: 23.8103, lon: 90.4125 },
  { name: 'Kyiv', lat: 50.4501, lon: 30.5234 },
];

export const NAV_LINKS = [
  { label: 'Inside', href: '#inside' },
  { label: 'Coaches', href: '#coaches' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Wins', href: '#wins' },
  { label: 'FAQs', href: '#faqs' },
];

export const PROOF_BRANDS = [
  'Forbes',
  'The Futur',
  'Bloomberg',
  'Financial Times',
  'LinkedIn Learning',
  'Marriott Bonvoy',
  'Digicel',
  'Lara Acosta',
];

export const PROMISE_STATEMENT =
  "This is not a course. It's a coaching community. You show up, you do the work, and you get direct feedback from people who've done it.";

export const SOUND_FAMILIAR_LINES = [
  "I don't know where to start.",
  "I don't know which expert to trust.",
  'I want to be a household name in my industry.',
  'I want content that moves the needle.',
  'I want more business opportunities.',
];

export const JAY_FACTS = [
  '350,000+ LinkedIn followers, ranked top globally 2023-26',
  'Internationally award-winning business and branding coach',
  'Scaled several online businesses to multiple six figures',
  'Teaches at university and as a LinkedIn Learning instructor',
];

export interface TeamMember {
  name: string;
  role: string;
  photoLabel: string;
  gradient: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Victoria Michaels',
    role: 'Writing',
    photoLabel: 'Photo: Victoria Michaels portrait',
    gradient: 'linear-gradient(145deg, #0E3B34 0%, #06100E 65%, #1A4E44 100%)',
  },
  {
    name: 'Stef Curcio',
    role: 'Lead generation',
    photoLabel: 'Photo: Stef Curcio portrait',
    gradient: 'linear-gradient(145deg, #13443C 0%, #091D19 60%, #245B50 100%)',
  },
  {
    name: 'Ubaid ur Rehman',
    role: 'Design',
    photoLabel: 'Photo: Ubaid ur Rehman portrait',
    gradient: 'linear-gradient(145deg, #0B2723 0%, #154A41 55%, #06100E 100%)',
  },
  {
    name: 'Kristina Dimanovska',
    role: 'Mindset',
    photoLabel: 'Photo: Kristina Dimanovska portrait',
    gradient: 'linear-gradient(145deg, #163E38 0%, #06100E 58%, #2B6257 100%)',
  },
  {
    name: 'Thahaseen Iqbal',
    role: 'Community manager',
    photoLabel: 'Photo: Thahaseen Iqbal portrait',
    gradient: 'linear-gradient(145deg, #0D332D 0%, #1F574D 52%, #06100E 100%)',
  },
];

export interface MasterclassItem {
  title: string;
  guest?: string;
  gradient: string;
  photoLabel: string;
}

export const MASTERCLASSES: MasterclassItem[] = [
  {
    title: 'Profile positioning',
    gradient: 'linear-gradient(160deg, #113C35 0%, #081C19 65%, #06100E 100%)',
    photoLabel: 'Photo: Profile positioning session',
  },
  {
    title: 'The $1M storytelling framework',
    gradient: 'linear-gradient(160deg, #194E45 0%, #0B2723 60%, #06100E 100%)',
    photoLabel: 'Photo: Storytelling framework session',
  },
  {
    title: 'Offer creation',
    gradient: 'linear-gradient(160deg, #0F352F 0%, #1C554B 55%, #06100E 100%)',
    photoLabel: 'Photo: Offer creation workshop',
  },
  {
    title: 'Turning a personal brand into a business',
    guest: 'with Chris Do',
    gradient: 'linear-gradient(160deg, #15473E 0%, #0B2723 58%, #06100E 100%)',
    photoLabel: 'Photo: Chris Do guest session',
  },
  {
    title: 'DMs that book sales calls',
    guest: 'with Charlotte Lloyd',
    gradient: 'linear-gradient(160deg, #0D312B 0%, #1E5A4F 62%, #06100E 100%)',
    photoLabel: 'Photo: Charlotte Lloyd guest session',
  },
  {
    title: 'Finding your ICP',
    guest: 'with Kristina Flynn',
    gradient: 'linear-gradient(160deg, #123E37 0%, #091E1B 58%, #06100E 100%)',
    photoLabel: 'Photo: Kristina Flynn guest session',
  },
];

export const FOR_YOU_JOIN = [
  'take part',
  'attend live sessions',
  'apply the feedback',
  'welcome honest redirection',
];

export const FOR_YOU_SKIP = [
  'to watch quietly',
  'skip the calls',
  'ignore feedback',
  'or find an engagement pod',
];

export const PLACEHOLDER_WINS = Array.from({ length: 12 }, (_, idx) => ({
  id: `win-${idx + 1}`,
  label: 'Testimonial placeholder',
  tall: idx % 3 === 0,
}));

export interface PricingPlan {
  id: 'yearly' | 'lifetime';
  label: string;
  price: number;
  cadence: string;
  cta: string;
}

export const PRICING_PLANS: Record<'yearly' | 'lifetime', PricingPlan> = {
  yearly: {
    id: 'yearly',
    label: '1 year',
    price: 1199,
    cadence: 'per year',
    cta: 'Become a member, $1,199/year',
  },
  lifetime: {
    id: 'lifetime',
    label: 'Lifetime',
    price: 1999,
    cadence: 'once',
    cta: 'Become a member, $1,999 once',
  },
};

export const PRICING_INCLUDED = [
  'Weekly live masterclasses and Q&As with Jay',
  'Direct access: Ask Jasmin, 24/5',
  '1:1 expert feedback across writing, design, lead gen, and mindset',
  '190+ hours of replays inside the masterclass vault',
  'Monthly guest sessions with industry practitioners',
  'Structured LinkedIn profile reviews',
  'Entry into the quarterly paid trip to Bosnia and Herzegovina',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Is this a course?',
    answer:
      'No. While you get access to 190+ hours of recorded sessions in the vault, Link Up is built around weekly live coaching, direct feedback on your actual posts and offers, and real accountability with fellow founders.',
  },
  {
    question: 'Are calls live?',
    answer:
      'Yes. Masterclasses, Q&As, and feedback clinics run live every week across time zones so members can raise their hand, get coached directly on screen, and learn from live breakdowns.',
  },
  {
    question: 'Are there replays?',
    answer:
      'Every live session is recorded and archived inside the vault shortly after it wraps, so you can catch up whenever your calendar gets heavy and revisit frameworks as your business grows.',
  },
  {
    question: 'Why only yearly?',
    answer:
      'Personal branding compounds over quarters, not weekends. A yearly commitment filters for founders who are ready to show up consistently, apply feedback, and build momentum—or you can choose Lifetime access once.',
  },
  {
    question: 'Is Link Up a pod?',
    answer:
      'Never. There are no forced comment rings, artificial engagement rules, or reciprocal likes. The focus is on positioning, writing, design, and conversations that bring genuine business opportunities.',
  },
  {
    question: 'What is the refund policy?',
    answer:
      'Full refund within 7 days of purchase, then no refunds. We also offer a 30% purchase parity discount in selected countries.',
  },
];
