import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard',  loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
  { path: 'sistemas',   loadComponent: () => import('./components/sistemas/sistemas.component').then(m => m.SistemasComponent) },
  { path: 'red',        loadComponent: () => import('./components/red/red.component').then(m => m.RedComponent) },
  { path: 'seguridad',  loadComponent: () => import('./components/seguridad/seguridad.component').then(m => m.SeguridadComponent) },
  { path: 'datos',      loadComponent: () => import('./components/datos/datos.component').then(m => m.DatosComponent) },
  { path: 'config',     loadComponent: () => import('./components/config/config.component').then(m => m.ConfigComponent) },
    { path: 'noticias',  loadComponent: () => import('./components/noticias/noticias.component').then(m => m.NoticiasComponent) },
];
