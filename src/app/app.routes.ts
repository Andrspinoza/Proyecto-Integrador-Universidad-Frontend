import { Routes } from '@angular/router';
import { authGuard } from './core/guards';
import { Shell } from './layout/shell';

export const routes: Routes = [
  {
    path: '',
    component: Shell,
    canActivate: [authGuard],
    children: [{ path: '', pathMatch: 'full', redirectTo: 'inicio' }],
  },
  { path: '**', redirectTo: '' },
];
