// src/app/features/user/user.routes.ts

import { Routes } from '@angular/router';
import { UserLayoutComponent } from './user-layout/user-layout';

export const USER_ROUTES: Routes = [{
  path: '',
  component: UserLayoutComponent,
  children: [{
    path: '',
    redirectTo: 'restaurants',
    pathMatch: 'full'
  },
  {
    path: 'restaurants',
    loadComponent: () => import('./restaurant-list/restaurant-list').then(m => m.RestaurantListComponent)
  },
  {
    path: 'restaurants/:id/menu',
    loadComponent: () => import('./menu-view/menu-view').then(m => m.MenuViewComponent)
  },
  {
    path: 'cart',
    loadComponent: () => import('./cart/cart').then(m => m.CartComponent)
  },
  {
    path: 'orders',
    loadComponent: () => import('./order-tracking/order-tracking').then(m => m.OrderTrackingComponent)
  },
  {
    path: 'orders/:id',
    loadComponent: () => import('./order-detail/order-detail').then(m => m.OrderDetailComponent)
  },
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile').then(m => m.ProfileComponent)
  }
]}
];