import { Component, computed, input } from '@angular/core';
import { MenuItem } from '../../models/restaurant.model';

@Component({
  selector: 'app-menu-card',
  template: `
    <article class="card dish">
      <div class="dish-top">
        <h3>{{ item().name }}</h3>
        @if (item().recommended) {
          <span class="badge badge-gold">⭐ Disyorkan</span>
        }
      </div>
      <p class="price">{{ priceLabel() }}</p>
      @if (item().inclusions.length) {
        <p class="incl">{{ item().inclusions.join(', ') }}</p>
      }
      <div class="tags">
        @if (item().freeDrink) {
          <span class="badge badge-red">Percuma Air</span>
        }
        @if (item().spicy) {
          <span class="badge badge-soft">🌶️ Pedas</span>
        }
      </div>
    </article>
  `,
})
export class MenuCardComponent {
  readonly item = input.required<MenuItem>();

  readonly priceLabel = computed(() => {
    const i = this.item();
    if (i.price === null) {
      return i.priceNote ?? 'Lain-lain';
    }
    const fmt = (n: number) => `RM ${n.toFixed(2)}`;
    return i.priceMax ? `${fmt(i.price)} – ${fmt(i.priceMax)}` : fmt(i.price);
  });
}
