// src/app/features/auth/auth.routes.ts

import { Routes } from '@angular/router';
import {publicGuard} from '../../core/guards/public-guard'

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    canActivate: [publicGuard],
    loadComponent: () => import('./login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    canActivate: [publicGuard],
    loadComponent: () => import('./register/register').then(m => m.RegisterComponent)
  }
];