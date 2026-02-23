// src/app/features/admin/admin.routes.ts

import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout/admin-layout';

export const ADMIN_ROUTES: Routes = [
  {path:'',
    component: AdminLayoutComponent,
    children:[{
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard').then(m => m.DashboardComponent)
  },
  {
    path: 'restaurants',
    loadComponent: () => import('./restaurant-management/restaurant-management').then(m => m.RestaurantManagementComponent)
  },
  {
    path: 'restaurants/create',
    loadComponent: () => import('./restaurant-form/restaurant-form').then(m => m.RestaurantFormComponent)
  },
  {
    path: 'restaurants/:id/edit',
    loadComponent: () => import('./restaurant-form/restaurant-form').then(m => m.RestaurantFormComponent)
  },
  {
    path: 'restaurants/:restaurantId/menu',
    loadComponent: () => import('./menu-management/menu-management').then(m => m.MenuManagementComponent)
  },
  {
    path: 'restaurants/:restaurantId/menu/create',
    loadComponent: () => import('./menu-item-form/menu-item-form').then(m => m.MenuItemFormComponent)
  },
  {
    path: 'restaurants/:restaurantId/menu/:menuItemId/edit',
    loadComponent: () => import('./menu-item-form/menu-item-form').then(m => m.MenuItemFormComponent)
  },
  {
    path: 'restaurants/:restaurantId/orders',
    loadComponent: () => import('./order-management/order-management').then(m => m.OrderManagementComponent)
  }]}
];