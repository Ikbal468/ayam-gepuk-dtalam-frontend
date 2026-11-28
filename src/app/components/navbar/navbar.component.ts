import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonHeader, IonMenuButton, IonToolbar } from '@ionic/angular';
import { RestaurantDataService } from '../../services/restaurant-data.service';

export const NAV_LINKS = [
  { path: '/home', label: 'Utama' },
  { path: '/menu', label: 'Menu' },
  { path: '/about', label: 'Kenali Kami' },
  { path: '/reviews', label: 'Ulasan' },
  { path: '/location', label: 'Lokasi' },
  { path: '/contact', label: 'Hubungi Kami' },
];

@Component({
  selector: 'app-navbar',
  imports: [IonHeader, IonToolbar, IonMenuButton, RouterLink, RouterLinkActive],
  template: `
    <ion-header class="nav">
      <ion-toolbar>
        <div class="container nav-inner">
          <a routerLink="/home" class="brand">
            <img src="assets/images/logo.jpg" alt="Logo Ayam Gepuk D'Talam" />
            <span>Ayam Gepuk D'Talam</span>
          </a>
          <nav class="nav-links">
            @for (l of links; track l.path) {
              <a [routerLink]="l.path" routerLinkActive="active">{{ l.label }}</a>
            }
          </nav>
          <a class="btn btn-primary nav-cta" [href]="data.whatsappUrl()" target="_blank" rel="noopener">
            WhatsApp Pemilik
          </a>
          <ion-menu-button class="nav-burger" menu="main-menu" autoHide="false"></ion-menu-button>
        </div>
      </ion-toolbar>
    </ion-header>
  `,
})
export class NavbarComponent {
  readonly data = inject(RestaurantDataService);
  readonly links = NAV_LINKS;
}
