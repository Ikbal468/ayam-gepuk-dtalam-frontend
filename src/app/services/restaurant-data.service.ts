import { Injectable } from '@angular/core';
import {
  BusinessProfile,
  CustomerReview,
  Flyer,
  MenuCategory,
  MenuItem,
  OperatingHours,
} from '../models/restaurant.model';

@Injectable({ providedIn: 'root' })
export class RestaurantDataService {
  readonly profile: BusinessProfile = {
    name: "Restoran Ayam Gepuk D'Talam",
    tagline: 'Ayam gepuk crispy, sambal mantap, harga berpatutan.',
    ssm: ['202603073157', 'AS0511915-W'],
    addressLines: [
      'No. 6-G, Jalan Pusat Komersial Bayu',
      'Bandar Sri Sendayan',
      '71950 Seremban, Negeri Sembilan',
    ],
    phoneDisplay: '019-254 1846',
    phoneTel: '+60192541846',
    whatsapp: '60192541846',
    contactPerson: 'Gazali',
    takeawayCharge: 0.6,
    perks: ['Nasi boleh tambah', 'Sambal boleh tambah', 'Kuah kacang boleh tambah', 'Sup kosong boleh tambah', 'Air boleh tambah'],
    amenities: ['Parkir Lot Percuma', 'Parkir Tepi Jalan Percuma', 'Mesra Kanak-kanak', 'Tempat Duduk Berkumpulan'],
    socials: {
      tiktok: 'https://www.tiktok.com/@ayamgepukdtalam',
      // Isi URL di sini apabila tersedia (ikon disembunyikan jika kosong):
      facebook: undefined,
      instagram: undefined,
      foodpanda: undefined,
      grab: undefined,
    },
  };

  readonly categories: MenuCategory[] = ['Menu Utama', 'Set Talam', 'Mee & Laksa', 'Add-On', 'Minuman'];

  readonly categoryLabels: Record<MenuCategory, string> = {
    'Menu Utama': 'Menu Utama',
    'Set Talam': 'Set Talam',
    'Mee & Laksa': 'Mee & Laksa',
    'Add-On': 'Menu Tambahan',
    Minuman: 'Minuman',
  };

  readonly flyers: Flyer[] = [
    {
      id: 'menu-utama',
      title: 'Menu Utama & COD',
      subtitle: 'Set Ayam Gepuk Crispy & Original, Nasi Lemak Basmathi, Laksa & Mee Rebus',
      image: 'assets/images/flyer-menu-utama.jpg',
    },
    {
      id: 'set-talam',
      title: 'Set Talam & Menu Minuman',
      subtitle: 'Set Talam untuk 3–5 orang, Menu Tambahan & Minuman Segar',
      image: 'assets/images/flyer-set-talam.jpg',
    },
  ];

  readonly menu: MenuItem[] = [
    {
      id: 1, name: 'Set C: Ayam Gepuk Crispy Biasa', category: 'Menu Utama', price: 9.9, freeDrink: true, spicy: true,
      inclusions: ['Nasi', 'Sambal', 'Kuah kacang', 'Kobis'],
    },
    {
      id: 2, name: 'Set B: Ayam Gepuk Crispy Standard', category: 'Menu Utama', price: 10.9, freeDrink: true, spicy: true,
      inclusions: ['Nasi', 'Sambal', 'Kuah kacang', 'Tempe', 'Tahu', 'Keropok', 'Kobis'],
    },
    {
      id: 3, name: 'Set A: Ayam Gepuk Crispy Special', category: 'Menu Utama', price: 12.5, freeDrink: true, spicy: true, recommended: true,
      inclusions: ['Nasi', 'Sambal', 'Kuah kacang', 'Tempe', 'Tahu', 'Keropok', 'Kobis goreng', 'Telur mata'],
    },
    {
      id: 4, name: 'Set C: Ayam Gepuk Original Biasa', category: 'Menu Utama', price: 9.9, freeDrink: true, spicy: true,
      inclusions: ['Nasi', 'Sambal', 'Kuah kacang', 'Kobis'],
    },
    {
      id: 5, name: 'Set B: Ayam Gepuk Original Standard', category: 'Menu Utama', price: 10.9, freeDrink: true, spicy: true,
      inclusions: ['Nasi', 'Sambal', 'Kuah kacang', 'Tempe', 'Tahu', 'Keropok', 'Kobis'],
    },
    {
      id: 6, name: 'Set A: Ayam Gepuk Original Special', category: 'Menu Utama', price: 12.5, freeDrink: true, spicy: true,
      inclusions: ['Nasi', 'Sambal', 'Kuah kacang', 'Tempe', 'Tahu', 'Keropok', 'Kobis goreng', 'Telur mata'],
    },
    {
      id: 7, name: 'Nasi Lemak Basmathi', category: 'Menu Utama', price: 9.9, freeDrink: true,
      inclusions: ['Nasi lemak basmathi', 'Ayam crispy', 'Sambal', 'Telur rebus', 'Kacang', 'Ikan bilis', 'Keropok', 'Timun'],
    },
    {
      id: 8, name: 'Nasi Lemak Basmathi Special', category: 'Menu Utama', price: 11.9, freeDrink: true, recommended: true,
      inclusions: ['Nasi lemak basmathi', 'Ayam crispy', 'Sambal', 'Telur mata', 'Kacang', 'Ikan bilis', 'Keropok', 'Timun'],
    },
    {
      id: 9, name: 'Ayam Kicap', category: 'Menu Utama', price: 9.9, freeDrink: true,
      inclusions: ['Nasi', 'Ayam kicap', 'Sambal'],
    },
    {
      id: 10, name: 'Ayam Kicap Special', category: 'Menu Utama', price: 11.9, freeDrink: true,
      inclusions: ['Nasi', 'Ayam kicap', 'Sambal', 'Tempe', 'Telur mata'],
    },
    {
      id: 11, name: 'Ayam Penyet Crispy', category: 'Menu Utama', price: 9.9, freeDrink: true, spicy: true,
      inclusions: ['Nasi', 'Ayam crispy', 'Sambal penyet'],
    },
    {
      id: 12, name: 'Ayam Penyet Crispy Special', category: 'Menu Utama', price: 11.9, freeDrink: true, spicy: true,
      inclusions: ['Nasi', 'Ayam crispy', 'Sambal penyet', 'Telur mata', 'Tempe'],
    },
    {
      id: 13, name: 'Ikan Keli Penyet', category: 'Menu Utama', price: 9.9, freeDrink: true, spicy: true,
      inclusions: ['Nasi', 'Ikan keli', 'Sambal', 'Timun', 'Tempe'],
    },
    {
      id: 14, name: 'Talam Set A (4 – 5 orang)', category: 'Set Talam', price: 46.0, spicy: true, recommended: true,
      inclusions: ['Ayam Gepuk Crispy', 'Hati dan pedal', 'Nasi', 'Sambal', 'Kuah kacang', 'Tempe', 'Tahu', 'Timun', 'Kobis'],
    },
    {
      id: 15, name: 'Talam Set B (3 – 4 orang)', category: 'Set Talam', price: 35.0, spicy: true,
      inclusions: ['Ayam Gepuk Crispy', 'Hati dan pedal', 'Nasi', 'Sambal', 'Kuah kacang', 'Tempe', 'Tahu', 'Timun', 'Kobis'],
    },
    {
      id: 16, name: 'Talam Set C', category: 'Set Talam', price: 42.0, spicy: true,
      inclusions: ['Ayam Gepuk Crispy 2 set', 'Ayam Kicap 2 set', 'Sambal Gepuk & Sambal Penyet'],
    },
    {
      id: 17, name: 'Talam Set D', category: 'Set Talam', price: 32.0, spicy: true,
      inclusions: ['Ayam Gepuk Crispy 2 ketul', 'Ayam Kicap 1 set', 'Sambal Gepuk & Sambal Penyet'],
    },
    {
      id: 18, name: 'Laksa', category: 'Mee & Laksa', price: 7.0, recommended: true,
      inclusions: ['Kuah pekat, lemak berasa', 'Telur rebus', 'Ulam-ulaman'],
    },
    {
      id: 19, name: 'Mee Rebus', category: 'Mee & Laksa', price: 7.0,
      inclusions: ['Kuah meletup, rasa tak akan lupa', 'Telur rebus', 'Taugeh'],
    },
    { id: 20, name: 'Ayam Goreng Crispy', category: 'Add-On', price: 6.0, inclusions: [] },
    { id: 21, name: 'Hati dan Pedal', category: 'Add-On', price: 3.0, inclusions: [] },
    { id: 22, name: 'Kobis Goreng', category: 'Add-On', price: 1.0, inclusions: [] },
    {
      id: 23, name: 'Air Sejuk (Teh O, Sirap, Oren)', category: 'Minuman', price: 2.0,
      inclusions: ['Boleh refill'],
    },
    {
      id: 24, name: 'Air Buah (Sourplum, Red Apple, Peach, Lychee)', category: 'Minuman', price: 2.8,
      inclusions: ['Hanya boleh refill air jenis yang sama sahaja'],
    },
    {
      id: 25, name: 'Air Panas (KitKat, White Coffee, Milo, Teh Tarik)', category: 'Minuman', price: 3.0,
      inclusions: [],
    },
    {
      id: 26, name: 'Air Sejuk (KitKat, White Coffee, Milo, Teh Tarik)', category: 'Minuman', price: 3.5,
      inclusions: [],
    },
    {
      id: 27, name: 'Jus Tembikai / Jus Carrot Susu', category: 'Minuman', price: 5.0,
      inclusions: ['Satu cawan plastik'],
    },
    { id: 28, name: 'Air Tin / Air Botol', category: 'Minuman', price: null, priceNote: 'Lain-lain', inclusions: [] },
  ];

  readonly bestsellers: MenuItem[] = [3, 14, 18].map((id) => this.menu.find((m) => m.id === id)!);

  readonly hours: OperatingHours[] = [
    { label: 'Dine-In', type: 'dine-in', days: 'Ahad – Khamis', hours: '11:00 pagi – 7:00 petang' },
    { label: 'Dine-In', type: 'dine-in', days: 'Jumaat – Sabtu', hours: '11:00 pagi – 9:00 malam' },
    { label: 'Foodpanda Delivery', type: 'delivery', days: 'Isnin, Selasa, Khamis', hours: '11:30 pagi – 7:00 petang' },
    { label: 'Foodpanda Delivery', type: 'delivery', days: 'Rabu', hours: '11:30 pagi – 7:25 petang' },
    { label: 'Foodpanda Delivery', type: 'delivery', days: 'Jumaat – Sabtu', hours: '11:30 pagi – 9:00 malam' },
  ];

  /** Ringkasan tema maklum balas pelanggan (diparafrasa). */
  readonly reviews: CustomerReview[] = [
    {
      author: 'Pelanggan Google', source: 'Google', rating: 5,
      text: 'Ayam besar, lembap di dalam dan rangup di luar. Memang puas hati!'
    },
    {
      author: 'Pelanggan Google', source: 'Google', rating: 4,
      text: 'Sambal gepuk seimbang pedasnya, sedap dimakan dengan nasi panas.'
    },
    {
      author: 'Pelanggan Google', source: 'Google', rating: 5,
      text: 'Laksa Utara 10/10! Kuah pekat dan portion yang banyak.'
    },
    {
      author: 'Pelanggan Foodpanda', source: 'Foodpanda', rating: 5,
      text: 'Keropok pun banyak, ayam crispy dan sampai masih panas.'
    },
    {
      author: 'Pelanggan Google', source: 'Google', rating: 5,
      text: 'Staf ramah dan sedia membantu. Sesuai untuk makan bersama keluarga.'
    },
  ];

  readonly ratings = {
    google: { score: 4.2, count: '45+' },
    foodpanda: { score: 5.0, count: '68+' },
  };

  readonly mapsCoords = '2.66964444028457,101.85262809631928';

  whatsappUrl(): string {
    return `https://wa.me/${this.profile.whatsapp}`;
  }

  mapsUrl(): string {
    return `https://www.google.com/maps/search/?api=1&query=${this.mapsCoords}`;
  }

  wazeUrl(): string {
    return `https://waze.com/ul?ll=${this.mapsCoords}&navigate=yes`;
  }

  mapsEmbedUrl(): string {
    return `https://www.google.com/maps?q=${this.mapsCoords}&z=17&output=embed`;
  }
}
