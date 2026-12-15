import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { IonContent, IonSearchbar, IonSegment, IonSegmentButton } from '@ionic/angular';
import { FooterComponent } from '../../components/footer/footer.component';
import { MenuCardComponent } from '../../components/menu-card/menu-card.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { MenuCategory } from '../../models/restaurant.model';
import { RestaurantDataService } from '../../services/restaurant-data.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-menu',
  imports: [IonContent, IonSegment, IonSegmentButton, IonSearchbar, NavbarComponent, FooterComponent, MenuCardComponent],
  template: `
    <app-navbar />
    <ion-content>
      <section class="page-hero">
        <div class="container">
          <h1>Menu Kami</h1>
          <p>Harga sebenar di kedai. Percuma tambah nasi, sambal, kuah kacang, sup kosong &amp; air.</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="promo" style="margin-bottom: 24px">
            <h2>Set RM 9.90 – Nasi, Sambal &amp; Air Boleh Tambah!</h2>
            <p>(Bungkus +RM {{ data.profile.takeawayCharge.toFixed(2) }})</p>
          </div>
          <div class="menu-tools">
            <ion-segment [scrollable]="true" [value]="category()" (ionChange)="category.set($any($event.detail.value))">
              <ion-segment-button value="Semua"><span>Semua</span></ion-segment-button>
              @for (c of data.categories; track c) {
                <ion-segment-button [value]="c"><span>{{ data.categoryLabels[c] }}</span></ion-segment-button>
              }
            </ion-segment>
            <ion-searchbar
              placeholder="Cari menu"
              [debounce]="150"
              (ionInput)="query.set($any($event.target).value ?? '')"
            ></ion-searchbar>
          </div>
          @if (filtered().length) {
            <div class="grid grid-3">
              @for (item of filtered(); track item.id) {
                <app-menu-card [item]="item" />
              }
            </div>
          } @else {
            <p class="empty">Tiada menu dijumpai. Cuba kata kunci lain.</p>
          }
          <p class="note">Harga tertakluk kepada perubahan. Air tin/botol: harga lain-lain. Hubungi kami untuk pertanyaan.</p>
        </div>
      </section>
      <app-footer />
    </ion-content>
  `,
})
export class MenuPage implements OnInit {
  readonly data = inject(RestaurantDataService);
  private readonly seo = inject(SeoService);

  readonly category = signal<MenuCategory | 'Semua'>('Semua');
  readonly query = signal('');

  readonly filtered = computed(() => {
    const cat = this.category();
    const q = this.query().trim().toLowerCase();
    return this.data.menu.filter(
      (m) =>
        (cat === 'Semua' || m.category === cat) &&
        (!q || `${m.name} ${m.inclusions.join(' ')}`.toLowerCase().includes(q)),
    );
  });

  ngOnInit(): void {
    this.seo.set(
      'Menu & Harga – Nasi Ayam Penyet Seremban',
      'Senarai menu dan harga sebenar: nasi ayam gepuk, ayam penyet, ayam kicap, nasi lemak, mee kari dan laksa utara di Bandar Sri Sendayan.',
    );
  }
}
