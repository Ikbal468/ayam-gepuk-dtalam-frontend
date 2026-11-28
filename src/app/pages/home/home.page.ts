import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { FooterComponent } from '../../components/footer/footer.component';
import { MenuCardComponent } from '../../components/menu-card/menu-card.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { RestaurantDataService } from '../../services/restaurant-data.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-home',
  imports: [IonContent, RouterLink, NavbarComponent, FooterComponent, MenuCardComponent],
  template: `
    <app-navbar />
    <ion-content>
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <span class="badge badge-gold">Nasi, Sambal &amp; Air Boleh Tambah!</span>
            <h1>Ayam Gepuk Crispy &amp; Laksa Utara Sebenar di Bandar Sri Sendayan</h1>
            <p>Ayam goreng rangup, sambal gepuk berapi dan hidangan berbaloi. Set bermula dari RM 9.90 sahaja.</p>
            <div class="btn-row">
              <a routerLink="/menu" class="btn btn-gold">Lihat Menu</a>
              <a [href]="data.whatsappUrl()" target="_blank" rel="noopener" class="btn btn-light">WhatsApp Pemilik</a>
            </div>
          </div>
          <img class="hero-logo" src="assets/images/logo.jpg" alt="Logo Ayam Gepuk D'Talam" />
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="promo">
            <h2>Set RM 9.90 – Nasi, Sambal &amp; Air Boleh Tambah!</h2>
            <p>Percuma air untuk set nasi utama. Bungkus: tambahan RM {{ data.profile.takeawayCharge.toFixed(2) }}.</p>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top: 0">
        <div class="container grid grid-3">
          <div class="card stat"><strong>{{ data.ratings.google.score }}★</strong>Google Reviews ({{ data.ratings.google.count }})</div>
          <div class="card stat"><strong>{{ data.ratings.foodpanda.score.toFixed(1) }}★</strong>Foodpanda Rating ({{ data.ratings.foodpanda.count }})</div>
          <div class="card stat"><strong>🅿️</strong>Free Parking &amp; Mesra Keluarga</div>
        </div>
      </section>

      <section class="section section-alt">
        <div class="container">
          <h2 class="section-title">Menu Pilihan Ramai</h2>
          <p class="section-sub">Hidangan yang paling digemari pelanggan kami.</p>
          <div class="grid grid-3">
            @for (item of data.bestsellers; track item.id) {
              <app-menu-card [item]="item" />
            }
          </div>
          <p class="center" style="margin-top: 24px"><a routerLink="/menu" class="btn btn-primary">Lihat Menu Penuh</a></p>
        </div>
      </section>

      <section class="section section-dark">
        <div class="container">
          <h2 class="section-title">Dine-In atau Delivery</h2>
          <p class="section-sub">Singgah ke kedai kami atau order melalui platform delivery.</p>
          <div class="btn-row" style="justify-content: center">
            <a [href]="data.mapsUrl()" target="_blank" rel="noopener" class="btn btn-gold">Location di Google Map</a>
            @if (data.profile.socials.foodpanda) {
              <a [href]="data.profile.socials.foodpanda" target="_blank" rel="noopener" class="btn btn-light">Foodpanda</a>
            }
            @if (data.profile.socials.grab) {
              <a [href]="data.profile.socials.grab" target="_blank" rel="noopener" class="btn btn-light">Grab Dine Out</a>
            }
            <a routerLink="/location" class="btn btn-light">Opening Hours</a>
          </div>
        </div>
      </section>
      <app-footer />
    </ion-content>
  `,
})
export class HomePage implements OnInit {
  readonly data = inject(RestaurantDataService);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.set(
      'Ayam Gepuk Sendayan & Laksa Utara',
      "Ayam Gepuk D'Talam di Bandar Sri Sendayan, Seremban. Nasi ayam penyet, ayam gepuk crispy dan laksa utara dari RM 9.90. Nasi, sambal & air boleh tambah!",
    );
  }
}
