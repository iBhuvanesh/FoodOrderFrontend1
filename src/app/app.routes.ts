// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role-guard';
import { Role } from './core/models/user.model';

export const routes: Routes = [
  // Default route
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  },

  // Auth Module (Public - Lazy Loaded)
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },

  // User Module (Protected - Lazy Loaded)
  {
    path: 'user',
    canActivate: [authGuard],
    loadChildren: () => import('./features/user/user.routes').then(m => m.USER_ROUTES)
  },

  // Admin Module (Protected - Role-based - Lazy Loaded)
  {
    path: 'admin',
    canActivate: [roleGuard([Role.RESTAURANT_ADMIN])],
    loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },

  // Wildcard route (404)
  {
    path: '**',
    redirectTo: 'auth/login'
  }
];