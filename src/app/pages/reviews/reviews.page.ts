import { Component, OnInit, inject, signal } from '@angular/core';
import { IonContent, IonModal } from '@ionic/angular';
import { FooterComponent } from '../../components/footer/footer.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { RestaurantDataService } from '../../services/restaurant-data.service';
import { SeoService } from '../../services/seo.service';

interface Tile {
  emoji: string;
  caption: string;
}

@Component({
  selector: 'app-reviews',
  imports: [IonContent, IonModal, NavbarComponent, FooterComponent],
  template: `
    <app-navbar />
    <ion-content>
      <section class="page-hero">
        <div class="container">
          <h1>Ulasan &amp; Galeri</h1>
          <p>Apa kata pelanggan tentang Ayam Gepuk D'Talam.</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="grid grid-2" style="max-width: 640px; margin: 0 auto 32px">
            <div class="card rating-card">
              <div class="big">{{ data.ratings.google.score }}</div>
              <div class="stars">★★★★☆</div>
              <p>Google Maps / 5.0 ({{ data.ratings.google.count }} ulasan)</p>
            </div>
            <div class="card rating-card">
              <div class="big">{{ data.ratings.foodpanda.score.toFixed(1) }}</div>
              <div class="stars">★★★★★</div>
              <p>Foodpanda / 5.0 ({{ data.ratings.foodpanda.count }} rating)</p>
            </div>
          </div>
          <h2 class="section-title">Kata Pelanggan</h2>
          <p class="section-sub">Ringkasan maklum balas pelanggan.</p>
          <div class="grid grid-3">
            @for (r of data.reviews; track $index) {
              <div class="card review">
                <div class="stars">{{ '★'.repeat(r.rating) }}{{ '☆'.repeat(5 - r.rating) }}</div>
                <p>"{{ r.text }}"</p>
                <small>{{ r.author }}</small>
              </div>
            }
          </div>
        </div>
      </section>
      <section class="section section-alt">
        <div class="container">
          <h2 class="section-title">Galeri Makanan &amp; Kedai</h2>
          <p class="section-sub">Gambar sebenar akan dimuatkan tidak lama lagi. Klik untuk lihat.</p>
          <div class="gallery">
            @for (t of tiles; track t.caption) {
              <button class="tile" type="button" (click)="selected.set(t)">
                {{ t.emoji }}<span>{{ t.caption }}</span>
              </button>
            }
          </div>
        </div>
      </section>
      <app-footer />

      <ion-modal [isOpen]="selected() !== null" (didDismiss)="selected.set(null)">
        <ng-template>
          <ion-content>
            <div class="modal-body">
              {{ selected()?.emoji }}
              <p style="font-weight:700">{{ selected()?.caption }}</p>
              <p style="font-size:.95rem;color:#6b5a54;max-width:340px">
                Gambar belum dimuat naik. Sila hubungi Web Developer di bawah untuk muat naik gambar makanan &amp; kedai atau sebarang kemas kini.
              </p>
              <div class="btn-row" style="justify-content:center;margin-top:8px">
                <a class="btn btn-gold" href="https://wa.me/601125486248" target="_blank" rel="noopener">WhatsApp Triple47 Developer</a>
                <button class="btn btn-primary" type="button" (click)="selected.set(null)">Tutup</button>
              </div>
            </div>
          </ion-content>
        </ng-template>
      </ion-modal>
    </ion-content>
  `,
})
export class ReviewsPage implements OnInit {
  readonly data = inject(RestaurantDataService);
  private readonly seo = inject(SeoService);

  readonly selected = signal<Tile | null>(null);
  readonly tiles: Tile[] = [
    { emoji: '🍗', caption: 'Ayam Gepuk Crispy' },
    { emoji: '🍜', caption: 'Laksa Utara' },
    { emoji: '🍛', caption: 'Nasi Lemak Ayam' },
    { emoji: '🌶️', caption: 'Sambal Gepuk' },
    { emoji: '🥘', caption: 'Mee Kari' },
    { emoji: '🍹', caption: 'Air Sejuk' },
    { emoji: '🏪', caption: 'Suasana Kedai' },
    { emoji: '👨‍👩‍👧', caption: 'Makan Bersama Keluarga' },
  ];

  ngOnInit(): void {
    this.seo.set(
      'Ulasan & Galeri – Laksa Utara Bandar Sri Sendayan',
      'Ulasan pelanggan Ayam Gepuk D\'Talam: rating 4.2★ Google dan 5.0★ Foodpanda. Ayam rangup, sambal seimbang dan laksa utara 10/10.',
    );
  }
}
