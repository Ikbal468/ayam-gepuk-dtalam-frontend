import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonModal } from '@ionic/angular';
import { FooterComponent } from '../../components/footer/footer.component';
import { MenuCardComponent } from '../../components/menu-card/menu-card.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { Flyer } from '../../models/restaurant.model';
import { RestaurantDataService } from '../../services/restaurant-data.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-home',
  imports: [IonContent, IonModal, RouterLink, NavbarComponent, FooterComponent, MenuCardComponent],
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
            <p>Percuma tambah nasi, sambal, kuah kacang, sup kosong &amp; air (dine-in). Bungkus: tambahan RM {{ data.profile.takeawayCharge.toFixed(2) }}.</p>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top: 0">
        <div
          class="flyer-carousel"
          (mouseenter)="paused.set(true)"
          (mouseleave)="paused.set(false)"
          (pointerdown)="onFlyerPointerDown($event)"
          (pointerup)="onFlyerPointerUp($event)"
          (pointercancel)="dragStartX = null"
        >
          <div class="flyer-stage">
            @for (f of data.flyers; track f.id; let i = $index) {
              <button
                class="flyer-slide"
                [class.active]="activeFlyer() === i"
                type="button"
                (click)="onFlyerClick(f)"
                [attr.aria-label]="'Lihat ' + f.title + ' dalam saiz penuh'"
                [attr.aria-hidden]="activeFlyer() !== i"
              >
                <img [src]="f.image" [alt]="f.title" draggable="false" />
              </button>
            }
          </div>
        </div>
        <div class="flyer-dots" role="tablist" aria-label="Pilih flyer">
          @for (f of data.flyers; track f.id; let i = $index) {
            <button
              type="button"
              class="flyer-dot"
              [class.active]="activeFlyer() === i"
              [attr.aria-label]="f.title"
              [attr.aria-selected]="activeFlyer() === i"
              (click)="activeFlyer.set(i)"
            ></button>
          }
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

      <ion-modal [isOpen]="zoomFlyer() !== null" (didDismiss)="zoomFlyer.set(null)">
        <ng-template>
          <ion-content>
            <div class="flyer-modal">
              @if (zoomFlyer(); as f) {
                <img [src]="f.image" [alt]="f.title" />
              }
              <button class="btn btn-primary" type="button" (click)="zoomFlyer.set(null)">Tutup</button>
            </div>
          </ion-content>
        </ng-template>
      </ion-modal>
    </ion-content>
  `,
})
export class HomePage implements OnInit, OnDestroy {
  readonly data = inject(RestaurantDataService);
  private readonly seo = inject(SeoService);

  readonly activeFlyer = signal(0);
  readonly paused = signal(false);
  readonly zoomFlyer = signal<Flyer | null>(null);
  private timerId?: ReturnType<typeof setInterval>;
  dragStartX: number | null = null;
  private didSwipe = false;

  ngOnInit(): void {
    this.seo.set(
      'Ayam Gepuk Sendayan & Laksa Utara',
      "Ayam Gepuk D'Talam di Bandar Sri Sendayan, Seremban. Nasi ayam penyet, ayam gepuk crispy dan laksa utara dari RM 9.90. Nasi, sambal & air boleh tambah!",
    );
    this.timerId = setInterval(() => {
      if (!this.paused() && !this.zoomFlyer()) {
        this.nextFlyer();
      }
    }, 10_000);
  }

  ngOnDestroy(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

  nextFlyer(): void {
    this.activeFlyer.update((i) => (i + 1) % this.data.flyers.length);
  }

  prevFlyer(): void {
    const len = this.data.flyers.length;
    this.activeFlyer.update((i) => (i - 1 + len) % len);
  }

  onFlyerPointerDown(event: PointerEvent): void {
    this.paused.set(true);
    this.dragStartX = event.clientX;
    this.didSwipe = false;
  }

  onFlyerPointerUp(event: PointerEvent): void {
    this.paused.set(false);
    if (this.dragStartX === null) return;
    const dx = event.clientX - this.dragStartX;
    this.dragStartX = null;
    if (Math.abs(dx) >= 40) {
      this.didSwipe = true;
      if (dx < 0) {
        this.nextFlyer();
      } else {
        this.prevFlyer();
      }
    }
  }

  onFlyerClick(flyer: Flyer): void {
    if (this.didSwipe) {
      this.didSwipe = false;
      return;
    }
    this.zoomFlyer.set(flyer);
  }
}
