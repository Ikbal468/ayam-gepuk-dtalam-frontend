export type MenuCategory = 'Menu Utama' | 'Set Talam' | 'Mee & Laksa' | 'Add-On' | 'Minuman';

export interface Flyer {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface MenuItem {
  id: number;
  name: string;
  category: MenuCategory;
  /** null = harga tidak tetap (cth. "Lain-lain") */
  price: number | null;
  priceMax?: number;
  priceNote?: string;
  inclusions: string[];
  description?: string;
  recommended?: boolean;
  freeDrink?: boolean;
  spicy?: boolean;
}

export interface CustomerReview {
  author: string;
  source: 'Google' | 'Foodpanda';
  rating: number;
  text: string;
}

export interface OperatingHours {
  label: string;
  type: 'dine-in' | 'delivery';
  days: string;
  hours: string;
}

export interface SocialLinks {
  tiktok: string;
  facebook?: string;
  instagram?: string;
  foodpanda?: string;
  grab?: string;
}

export interface BusinessProfile {
  name: string;
  tagline: string;
  ssm: string[];
  addressLines: string[];
  phoneDisplay: string;
  phoneTel: string;
  whatsapp: string;
  contactPerson: string;
  takeawayCharge: number;
  perks: string[];
  amenities: string[];
  socials: SocialLinks;
}
