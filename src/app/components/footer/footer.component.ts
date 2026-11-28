import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RestaurantDataService } from '../../services/restaurant-data.service';
import { NAV_LINKS } from '../navbar/navbar.component';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="container grid grid-3">
        <div>
          <img class="logo" src="assets/images/logo.jpg" alt="Logo Ayam Gepuk D'Talam" />
          <h4>{{ p.name }}</h4>
          <p>{{ p.tagline }}</p>
          <p>SSM: {{ p.ssm.join(' / ') }}</p>
        </div>
        <div>
          <h4>Pautan Pantas</h4>
          <ul>
            @for (l of links; track l.path) {
              <li><a [routerLink]="l.path">{{ l.label }}</a></li>
            }
          </ul>
        </div>
        <div>
          <h4>Hubungi &amp; Lokasi</h4>
          @for (line of p.addressLines; track line) {
            <p>{{ line }}</p>
          }
          <p>
            Tel: <a [href]="'tel:' + p.phoneTel">{{ p.phoneDisplay }}</a> ({{ p.contactPerson }})
          </p>
          <p>Ahad–Khamis 11 pagi–7 petang<br />Jumaat–Sabtu 11 pagi–9 malam</p>
          <div class="socials">
            <a [href]="p.socials.tiktok" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok" style="display:inline-flex;align-items:center;justify-content:center;padding:8px 12px">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
            </a>
            @if (p.socials.facebook) { <a [href]="p.socials.facebook" target="_blank" rel="noopener">Facebook</a> }
            @if (p.socials.instagram) { <a [href]="p.socials.instagram" target="_blank" rel="noopener">Instagram</a> }
            @if (p.socials.foodpanda) { <a [href]="p.socials.foodpanda" target="_blank" rel="noopener">Foodpanda</a> }
            @if (p.socials.grab) { <a [href]="p.socials.grab" target="_blank" rel="noopener">Grab</a> }
          </div>
        </div>
      </div>
      <div class="container copy">
        © 2026 {{ p.name }}. Hak cipta terpelihara.
        <div style="margin-top:12px;display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap">
          <span>Developed by</span>
          <a href="https://wa.me/601125486248" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:5px;color:#f4a900;font-weight:700">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="16 18 22 12 16 6"></polyline>
              <line x1="14" y1="4" x2="10" y2="20"></line>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
            Triple47 Developer
          </a>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly p = inject(RestaurantDataService).profile;
  readonly links = NAV_LINKS;
}
