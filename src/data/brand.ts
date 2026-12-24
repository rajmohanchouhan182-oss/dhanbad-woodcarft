export const BRAND = {
  name: 'Dhanbad Woodcraft',
  tagline: 'Handcrafted Solid Wood Furniture Built for Generations',
  address: 'Nichitpur Township, Tetulmari, Dhanbad, Jharkhand - 828121',
  shortAddress: 'Tetulmari, Dhanbad, Jharkhand',
  phoneDisplay: '+91-9576885600',
  phoneHref: 'tel:+919576885600',
  whatsappNumber: '919576885600',
  email: 'contact@dhanbadwoodcraft.in',
  emailHref: 'mailto:contact@dhanbadwoodcraft.in',
  hours: 'Mon–Sat: 9:30 AM – 8:00 PM',
  sundayHours: 'Sunday: By Prior Appointment',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Nichitpur+Township+Tetulmari+Dhanbad+Jharkhand+828121',
  freeDeliveryThreshold: 25000,
} as const;

export type RouteId =
  | 'home'
  | 'shop'
  | 'materials'
  | 'custom'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'returns'
  | 'admin';

export const VALID_ROUTES: readonly RouteId[] = [
  'home',
  'shop',
  'materials',
  'custom',
  'about',
  'contact',
  'privacy',
  'terms',
  'returns',
  'admin',
];

export const ASSETS = {
  heroLiving: '/src/assets/images/hero_sheesham_living_1797179779457.jpg',
  kingBed: '/src/assets/images/product_king_bed_1797179752878.jpg',
  teakDining: '/src/assets/images/product_teak_dining_1797179756113.jpg',
  poojaMandir: '/src/assets/images/product_pooja_mandir_1797179752517.jpg',
  studyDesk: '/src/assets/images/product_study_desk_1797179753786.jpg',
  workshopKarigar: '/src/assets/images/workshop_karigar_craft_1797179754987.jpg',
  teakWardrobe: '/src/assets/images/product_teak_wardrobe_1797182023090.jpg',
  woodenBookshelf: '/src/assets/images/product_wooden_bookshelf_1797182023063.jpg',
  modularKitchen: '/src/assets/images/product_modular_kitchen_1797182024404.jpg',
  bedroomDresser: '/src/assets/images/product_bedroom_dresser_1797182023636.jpg',
  livingConsole: '/src/assets/images/product_living_console_1797182024423.jpg',
  teakDoor: '/src/assets/images/product_teak_door_1797182022103.jpg',
} as const;

let runtimeWhatsAppNumber: string = BRAND.whatsappNumber;

export function normalizeWhatsAppDigits(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  if (digits.length >= 11) return digits;
  return BRAND.whatsappNumber;
}

export function setRuntimeWhatsAppNumber(phoneOrDigits: string): void {
  runtimeWhatsAppNumber = normalizeWhatsAppDigits(phoneOrDigits);
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(message: string, targetNumber?: string): string {
  const digits = targetNumber ? normalizeWhatsAppDigits(targetNumber) : runtimeWhatsAppNumber;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function parseHashRoute(hash: string): RouteId {
  const cleaned = hash.replace(/^#/, '').split('?')[0].toLowerCase() as RouteId;
  if (VALID_ROUTES.includes(cleaned)) {
    return cleaned;
  }
  return 'home';
}
