import type { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'home', loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage) },
  { path: 'menu', loadComponent: () => import('./pages/menu/menu.page').then((m) => m.MenuPage) },
  { path: 'about', loadComponent: () => import('./pages/about/about.page').then((m) => m.AboutPage) },
  { path: 'reviews', loadComponent: () => import('./pages/reviews/reviews.page').then((m) => m.ReviewsPage) },
  { path: 'location', loadComponent: () => import('./pages/location/location.page').then((m) => m.LocationPage) },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact.page').then((m) => m.ContactPage) },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' },
];
