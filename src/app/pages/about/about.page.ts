import { Component, OnInit, inject } from '@angular/core';
import { IonContent } from '@ionic/angular';
import { FooterComponent } from '../../components/footer/footer.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-about',
  imports: [IonContent, NavbarComponent, FooterComponent],
  template: `
    <app-navbar />
    <ion-content>
      <section class="page-hero">
        <div class="container">
          <h1>Kenali Kami</h1>
          <p>Hidangan ayam gepuk yang jujur, rangup dan berbaloi di Bandar Sri Sendayan.</p>
        </div>
      </section>
      <section class="section">
        <div class="container" style="max-width: 760px">
          <h2 class="section-title">Dari Sendayan, Untuk Anda</h2>
          <p>
            Restoran Ayam Gepuk D'Talam ialah kedai makan berdaftar di Bandar Sri Sendayan, Negeri Sembilan
            (SSM 202603073157 / AS0511915-W), dibuka pada tahun 2026. Kami menghidangkan ayam goreng rangup,
            sambal gepuk yang berapi, nasi lemak dan laksa utara dengan harga yang mesra poket.
          </p>
          <p>
            Di D'Talam, nasi, sambal dan air boleh ditambah untuk pelanggan yang makan di kedai. Kami mahu setiap
            pelanggan pulang dengan perut kenyang dan hati puas.
          </p>
        </div>
      </section>
      <section class="section section-alt">
        <div class="container">
          <h2 class="section-title">3 Keistimewaan Kami</h2>
          <div class="grid grid-3" style="margin-top: 24px">
            <div class="card pillar"><div class="icon">🍗</div><h3>Digoreng Segar Setiap Hari</h3><p>Ayam besar, lembap di dalam dan rangup di luar.</p></div>
            <div class="card pillar"><div class="icon">🌶️</div><h3>Sambal Gepuk Istimewa</h3><p>Sambal dengan pedas yang seimbang, sedap bersama nasi panas.</p></div>
            <div class="card pillar"><div class="icon">🍚</div><h3>Portion Berbaloi</h3><p>Nasi, sambal, kuah kacang, sup kosong dan air boleh tambah (free refill).</p></div>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <h2 class="section-title">Pengalaman Makan</h2>
          <p class="section-sub">Sesuai untuk semua.</p>
          <div class="grid grid-3">
            <div class="card center"><h3>🧍 Makan Bersendirian</h3><p>Set jimat yang cepat dan mengenyangkan.</p></div>
            <div class="card center"><h3>👨‍👩‍👧 Bersama Keluarga</h3><p>Mesra kanak-kanak dengan parkir percuma.</p></div>
            <div class="card center"><h3>👥 Berkumpulan</h3><p>Tempat duduk selesa untuk rakan dan rombongan.</p></div>
          </div>
        </div>
      </section>
      <app-footer />
    </ion-content>
  `,
})
export class AboutPage implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.set(
      'Kenali Kami – Ayam Gepuk Sendayan',
      "Kenali Restoran Ayam Gepuk D'Talam di Bandar Sri Sendayan: ayam digoreng segar, sambal gepuk istimewa dan portion berbaloi.",
    );
  }
}
