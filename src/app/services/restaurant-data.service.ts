import { Injectable } from '@angular/core';
import {
  BusinessProfile,
  CustomerReview,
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
    perks: ['Nasi boleh tambah', 'Sambal boleh tambah', 'Air boleh tambah'],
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

  readonly categories: MenuCategory[] = ['Menu Utama', 'Mee & Laksa', 'Add-On', 'Minuman'];

  readonly categoryLabels: Record<MenuCategory, string> = {
    'Menu Utama': 'Menu Utama',
    'Mee & Laksa': 'Mee & Laksa',
    'Add-On': 'Add-On / Lauk Tambahan',
    Minuman: 'Minuman',
  };

  readonly menu: MenuItem[] = [
    {
      id: 1, name: 'Nasi Ayam Gepuk', category: 'Menu Utama', price: 9.9, freeDrink: true, spicy: true,
      inclusions: ['Nasi putih', 'Ayam crispy', 'Sambal gepuk', 'Kobis', 'Tauhu', 'Tempe']
    },
    {
      id: 2, name: 'Nasi Ayam Gepuk Special', category: 'Menu Utama', price: 11.9, freeDrink: true, spicy: true, recommended: true,
      inclusions: ['Nasi putih', 'Ayam goreng crispy', 'Sambal gepuk', 'Kobis goreng', 'Telur mata', 'Tauhu', 'Tempe']
    },
    {
      id: 3, name: 'Nasi Ayam Penyet', category: 'Menu Utama', price: 9.9, freeDrink: true, spicy: true,
      inclusions: ['Nasi putih', 'Ayam crispy', 'Sambal penyet', 'Timun']
    },
    {
      id: 4, name: 'Nasi Ayam Penyet Special', category: 'Menu Utama', price: 11.9, freeDrink: true, spicy: true,
      inclusions: ['Nasi putih', 'Ayam crispy', 'Sambal penyet', 'Tauhu', 'Tempe', 'Telur goreng', 'Timun']
    },
    {
      id: 5, name: 'Nasi Ayam Kicap', category: 'Menu Utama', price: 9.9, freeDrink: true,
      inclusions: ['Nasi putih', 'Ayam kicap', 'Sambal', 'Timun']
    },
    {
      id: 6, name: 'Ayam Kicap Special', category: 'Menu Utama', price: 11.9, freeDrink: true,
      inclusions: ['Nasi putih', 'Ayam kicap', 'Sambal', 'Tempe', 'Telur goreng', 'Timun']
    },
    {
      id: 7, name: 'Nasi Lemak Telur Mata', category: 'Menu Utama', price: 4.5,
      inclusions: ['Nasi lemak', 'Sambal ikan bilis', 'Telur mata']
    },
    {
      id: 8, name: 'Nasi Lemak Ayam Crispy', category: 'Menu Utama', price: 8.0, priceMax: 8.9, recommended: true,
      inclusions: ['Nasi lemak', 'Sambal ikan bilis', 'Kangkung', 'Ayam goreng crispy']
    },
    {
      id: 9, name: 'Nasi Lemak Beras Basmati Ayam', category: 'Menu Utama', price: 9.9,
      inclusions: ['Nasi lemak (beras basmati)', 'Sambal', 'Ayam crispy', 'Kacang', 'Ikan bilis', 'Telur rebus', 'Timun']
    },
    {
      id: 10, name: 'Nasi Lemak Beras Basmati Special', category: 'Menu Utama', price: 11.9,
      inclusions: ['Nasi lemak (beras basmati)', 'Sambal', 'Ayam crispy', 'Kacang', 'Ikan bilis', 'Telur goreng', 'Timun']
    },
    {
      id: 11, name: 'Mee Kari', category: 'Mee & Laksa', price: 6.5,
      inclusions: ['Mee', 'Kuah kari', 'Sayur-sayuran', 'Telur rebus']
    },
    {
      id: 12, name: 'Laksa Utara (Kuah Pekat)', category: 'Mee & Laksa', price: 7.0,
      inclusions: ['Laksa utara kuah pekat', 'Telur rebus', 'Ulam-ulaman']
    },
    { id: 13, name: 'Add-On: Ayam Crispy (Ala Carte)', category: 'Add-On', price: 6.0, inclusions: [] },
    { id: 14, name: 'Add-On: Hati, Pedal, Jantung', category: 'Add-On', price: 3.0, inclusions: [] },
    { id: 15, name: 'Add-On: Kobis Goreng', category: 'Add-On', price: 1.0, inclusions: [] },
    { id: 16, name: 'Air Sejuk (Teh O, Sirap, Oren)', category: 'Minuman', price: 1.5, inclusions: [] },
    { id: 17, name: 'Air Panas (Nestle)', category: 'Minuman', price: 3.0, inclusions: [] },
    { id: 18, name: 'Air Sejuk (Nestle)', category: 'Minuman', price: 3.5, inclusions: [] },
    { id: 19, name: 'Air Tin / Air Botol', category: 'Minuman', price: null, priceNote: 'Lain-lain', inclusions: [] },
  ];

  readonly bestsellers: MenuItem[] = [2, 8, 12].map((id) => this.menu.find((m) => m.id === id)!);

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
