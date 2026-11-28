import { Component, OnInit, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { IonContent } from '@ionic/angular';
import { FooterComponent } from '../../components/footer/footer.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { RestaurantDataService } from '../../services/restaurant-data.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-location',
  imports: [IonContent, NavbarComponent, FooterComponent],
  template: `
    <app-navbar />
    <ion-content>
      <section class="page-hero">
        <div class="container">
          <h1>Lokasi &amp; Waktu Operasi</h1>
          <p>Singgah ke kedai kami di Bandar Sri Sendayan.</p>
        </div>
      </section>
      <section class="section">
        <div class="container grid grid-2">
          <div class="card">
            <h3>📍 Alamat</h3>
            @for (line of data.profile.addressLines; track line) {
              <p style="margin: 2px 0">{{ line }}</p>
            }
            <h3 style="margin-top: 18px">Kemudahan</h3>
            <div class="chips">
              @for (a of data.profile.amenities; track a) {
                <span class="badge badge-soft">✔ {{ a }}</span>
              }
            </div>
            <div class="btn-row" style="margin-top: 18px">
              <a class="btn btn-primary" [href]="data.mapsUrl()" target="_blank" rel="noopener">Location di Google Map</a>
              <a class="btn btn-outline" [href]="data.wazeUrl()" target="_blank" rel="noopener">Open in Waze</a>
            </div>
          </div>
          <iframe class="map" title="Peta lokasi Ayam Gepuk D'Talam" loading="lazy" [src]="mapUrl"></iframe>
        </div>
      </section>
      <section class="section section-alt">
        <div class="container">
          <h2 class="section-title">Waktu Operasi</h2>
          <p class="section-sub">Perbandingan waktu makan di kedai dan penghantaran Foodpanda.</p>
          <div class="table-wrap">
            <table class="hours">
              <thead><tr><th>Perkhidmatan</th><th>Hari</th><th>Waktu</th></tr></thead>
              <tbody>
                @for (h of data.hours; track $index) {
                  <tr><td>{{ h.label }}</td><td>{{ h.days }}</td><td>{{ h.hours }}</td></tr>
                }
              </tbody>
            </table>
          </div>
          <p class="note">Waktu boleh berubah. Sila hubungi kami untuk pengesahan.</p>
        </div>
      </section>
      <app-footer />
    </ion-content>
  `,
})
export class LocationPage implements OnInit {
  readonly data = inject(RestaurantDataService);
  private readonly seo = inject(SeoService);
  readonly mapUrl: SafeResourceUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(this.data.mapsEmbedUrl());

  ngOnInit(): void {
    this.seo.set(
      'Lokasi & Waktu Operasi – Ayam Gepuk Sendayan',
      'No. 6-G, Jalan Pusat Komersial Bayu, Bandar Sri Sendayan, 71950 Seremban. Waktu operasi, parkir percuma dan arah ke Ayam Gepuk D\'Talam.',
    );
  }
}
