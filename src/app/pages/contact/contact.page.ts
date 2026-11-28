import { Component, OnInit, inject } from '@angular/core';
import { IonContent } from '@ionic/angular';
import { FooterComponent } from '../../components/footer/footer.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { RestaurantDataService } from '../../services/restaurant-data.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-contact',
  imports: [IonContent, NavbarComponent, FooterComponent],
  template: `
    <app-navbar />
    <ion-content>
      <section class="page-hero">
        <div class="container">
          <h1>Hubungi Kami</h1>
          <p>Ada soalan? Berbual terus dengan pemilik, {{ p.contactPerson }}.</p>
        </div>
      </section>
      <section class="section">
        <div class="container grid grid-3">
          <div class="card contact-card">
            <div class="icon">💬</div>
            <h3>WhatsApp Pemilik</h3>
            <p>Untuk pertanyaan dan maklumat dengan {{ p.contactPerson }}.</p>
            <a class="btn btn-primary" [href]="data.whatsappUrl()" target="_blank" rel="noopener">Mesej di WhatsApp</a>
          </div>
          <div class="card contact-card">
            <div class="icon">📞</div>
            <h3>Telefon</h3>
            <p>{{ p.phoneDisplay }}</p>
            <a class="btn btn-outline" [href]="'tel:' + p.phoneTel">Telefon Sekarang</a>
          </div>
          <div class="card contact-card">
            <div class="icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
            </div>
            <h3>TikTok</h3>
            <p>&#64;ayamgepukdtalam</p>
            <a class="btn btn-outline" [href]="p.socials.tiktok" target="_blank" rel="noopener">Follow Kami</a>
          </div>
          @if (p.socials.foodpanda) {
            <div class="card contact-card">
              <div class="icon">🛵</div>
              <h3>Foodpanda</h3>
              <p>Pesan penghantaran melalui Foodpanda.</p>
              <a class="btn btn-gold" [href]="p.socials.foodpanda" target="_blank" rel="noopener">Buka Foodpanda</a>
            </div>
          }
          @if (p.socials.grab) {
            <div class="card contact-card">
              <div class="icon">🍽️</div>
              <h3>Grab Dine Out</h3>
              <p>Nikmati tawaran melalui Grab.</p>
              <a class="btn btn-gold" [href]="p.socials.grab" target="_blank" rel="noopener">Buka Grab</a>
            </div>
          }
          @if (p.socials.facebook) {
            <div class="card contact-card">
              <div class="icon">👍</div>
              <h3>Facebook</h3>
              <a class="btn btn-outline" [href]="p.socials.facebook" target="_blank" rel="noopener">Layari Facebook</a>
            </div>
          }
          @if (p.socials.instagram) {
            <div class="card contact-card">
              <div class="icon">📷</div>
              <h3>Instagram</h3>
              <a class="btn btn-outline" [href]="p.socials.instagram" target="_blank" rel="noopener">Layari Instagram</a>
            </div>
          }
        </div>
      </section>
      <app-footer />
    </ion-content>
  `,
})
export class ContactPage implements OnInit {
  readonly data = inject(RestaurantDataService);
  readonly p = this.data.profile;
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.set(
      'Hubungi Kami',
      "Hubungi Gazali, pemilik Ayam Gepuk D'Talam Bandar Sri Sendayan melalui WhatsApp atau telefon 019-254 1846. Ikuti kami di TikTok.",
    );
  }
}
