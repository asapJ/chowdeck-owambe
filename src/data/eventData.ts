import type { AsoEbiOption, LagosZone, RegistryItem, ScheduleId } from '../types/owambe';

export const EVENT_INFO = {
  couple: 'Tobi & Ada',
  monogram: 'T & A',
  hashtag: '#TobiAndAda2027',
  dateLabel: 'Saturday, January 23, 2027',
  venueShort: 'Landmark Event Centre, VI, Lagos',
  venueFull: 'Landmark Event Centre, Plot 2 & 3 Water Corporation Dr, VI, Lagos',
  passVenueLine: 'Sat, Jan 23, 2027 • Landmark VI, Lagos',
};

export const STEP_ITEMS = [
  { step: 1 as const, label: '1. Invite' },
  { step: 2 as const, label: '2. RSVP' },
  { step: 3 as const, label: '3. Aso Ebi' },
  { step: 4 as const, label: '4. Gifting' },
  { step: 5 as const, label: '5. Pass' },
];

export const SCHEDULE_ITEMS: Array<{
  id: ScheduleId;
  title: string;
  detail: string;
}> = [
  {
    id: 'reception',
    title: 'Reception • 2:00 PM',
    detail: 'Hall 2, Landmark VI • QR Pass Required',
  },
  {
    id: 'trad',
    title: 'Engagement • 10:00 AM',
    detail: 'Marquee Suite • Family & Well-Wishers',
  },
];

export const DEMO_GUESTS = [
  { name: 'Chidinma Okafor', phone: '+234 809 221 4400' },
  { name: 'Tunde Bakare', phone: '+234 803 456 7890' },
  { name: 'Femi Adeyemi', phone: '+234 812 900 3112' },
];

export const MEAL_OPTIONS = [
  'Smoky Party Jollof & Peppered Turkey',
  'Amala, Gbegiri & Assorted Meat',
  'Grilled Croaker Fish & Plantain',
];

export const ASO_EBI_OPTIONS: AsoEbiOption[] = [
  {
    id: 'lace',
    code: 'LACE',
    swatchVariant: 'emerald',
    title: 'Swiss Cord Lace + Champagne Gele',
    fabricName: "Bride's Circle: Swiss Cord Lace + Gele",
    price: 85000,
    description: '5 yards emerald luxury lace + headtie • Auto-confirms VIP seat',
  },
  {
    id: 'cashmere',
    code: 'FILA',
    swatchVariant: 'gold',
    title: 'Premium Cashmere + Champagne Fila',
    fabricName: "Groom's Circle: Cashmere + Woven Fila",
    price: 65000,
    description: '4 yards breathable cream cashmere + hand-woven cap',
  },
  {
    id: 'none',
    code: 'RSVP',
    swatchVariant: 'neutral',
    title: 'No Aso Ebi Needed',
    fabricName: 'None',
    price: 0,
    description: 'Proceed with dress-code attire (Emerald & Champagne Gold)',
  },
];

export const LAGOS_ZONES: LagosZone[] = [
  { name: 'Lekki Phase 1', fee: 3500 },
  { name: 'Victoria Island', fee: 3500 },
  { name: 'Ikoyi', fee: 3500 },
  { name: 'Ikeja GRA', fee: 4000 },
  { name: 'Yaba / Surulere', fee: 3500 },
];

export const CASH_AMOUNTS = [0, 25000, 50000, 100000];

export const REGISTRY_ITEMS: RegistryItem[] = [
  {
    id: 'moet',
    title: 'Moët & Chandon Celebration Box',
    itemName: 'Moët & Chandon Imperial Gift Box',
    category: 'Chowstore Drinks • In Stock',
    price: 140000,
  },
  {
    id: 'nespresso',
    title: 'Nespresso Essenza Mini Machine',
    itemName: 'Nespresso Essenza Mini Coffee Maker',
    category: 'Chowstore Home • In Stock',
    price: 185000,
  },
  {
    id: 'towels',
    title: '6-Pc Luxury Cotton Towel Set',
    itemName: '6-Piece Egyptian Cotton Towel Bundle',
    category: 'Chowstore Essentials • In Stock',
    price: 65000,
  },
];
