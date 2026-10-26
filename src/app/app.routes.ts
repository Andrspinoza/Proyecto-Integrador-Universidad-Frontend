import { Routes } from '@angular/router';
import { authGuard, invitadoGuard } from './core/guards';
import { Shell } from './layout/shell';

export const routes: Routes = [
  {
    path: 'acceso',
    canActivate: [invitadoGuard],
    loadComponent: () => import('./pages/acceso/acceso').then((m) => m.Acceso),
  },
  {
    path: '',
    component: Shell,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'inicio' },
      { path: 'inicio', loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio) },
      { path: 'explorar', loadComponent: () => import('./pages/explorar/explorar').then((m) => m.Explorar) },
      { path: 'mis-meetups', loadComponent: () => import('./pages/mis-meetups/mis-meetups').then((m) => m.MisMeetups) },
      { path: 'mi-perfil', loadComponent: () => import('./pages/mi-perfil/mi-perfil').then((m) => m.MiPerfil) },
    ],
  },
  { path: '**', redirectTo: '' },
];
