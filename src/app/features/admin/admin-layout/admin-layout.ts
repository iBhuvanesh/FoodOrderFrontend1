// src/app/features/admin/admin-layout/admin-layout.component.ts

import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen flex">
      <!-- Sidebar -->
      <aside class="w-64 bg-gray-800 text-white">
        <div class="p-4">
          <h2 class="text-2xl font-bold">Admin Panel</h2>
          <p class="text-sm text-gray-400 mt-1">{{ currentUser?.username }}</p>
        </div>
        
        <nav class="mt-8">
          <a routerLink="/admin/dashboard" 
             routerLinkActive="bg-gray-900 border-l-4 border-primary-500"
             class="flex items-center px-6 py-3 hover:bg-gray-700 transition-colors">
            <span>Dashboard</span>
          </a>
          
          <a routerLink="/admin/restaurants" 
             routerLinkActive="bg-gray-900 border-l-4 border-primary-500"
             class="flex items-center px-6 py-3 hover:bg-gray-700 transition-colors">
            <span>My Restaurants</span>
          </a>
          
          <a (click)="logout()" 
             class="flex items-center px-6 py-3 hover:bg-gray-700 transition-colors cursor-pointer">
            <span>Logout</span>
          </a>
        </nav>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 bg-gray-50 overflow-auto">
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class AdminLayoutComponent {
  private authService = inject(AuthService);
  currentUser = this.authService.currentUserValue;

  logout(): void {
    this.authService.logout();
  }
}