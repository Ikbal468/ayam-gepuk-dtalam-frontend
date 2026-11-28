import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonApp, IonContent, IonMenu, IonRouterOutlet, MenuController } from '@ionic/angular';
import { NAV_LINKS } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  imports: [IonApp, IonRouterOutlet, IonMenu, IonContent, RouterLink, RouterLinkActive],
  template: `
    <ion-app>
      <ion-menu menuId="main-menu" contentId="main-content" side="end">
        <ion-content>
          <nav class="drawer-list">
            <img src="assets/images/logo.jpg" alt="Logo Ayam Gepuk D'Talam" />
            @for (l of links; track l.path) {
              <a [routerLink]="l.path" routerLinkActive="active" (click)="close()">{{ l.label }}</a>
            }
          </nav>
        </ion-content>
      </ion-menu>
      <ion-router-outlet id="main-content"></ion-router-outlet>
    </ion-app>
  `,
})
export class AppComponent {
  private readonly menuCtrl = inject(MenuController);
  readonly links = NAV_LINKS;

  close(): void {
    this.menuCtrl.close();
  }
}
