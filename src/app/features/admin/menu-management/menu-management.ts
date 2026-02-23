
// src/app/features/admin/menu-management/menu-management.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MenuService } from '../../../core/services/menu';
import { RestaurantService } from '../../../core/services/restaurant';
import { MenuItem } from '../../../core/models/menu-item.model';
import { Restaurant } from '../../../core/models/restaurant.model';
import { ToastrService } from 'ngx-toastr';
import { LoaderComponent } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-menu-management',
  standalone: true,
  imports: [CommonModule, RouterLink, LoaderComponent],
  templateUrl: './menu-management.html'
})
export class MenuManagementComponent implements OnInit {
  restaurant: Restaurant | null = null;
  menuItems: MenuItem[] = [];
  filteredMenuItems: MenuItem[] = [];
  categories: string[] = [];
  selectedCategory = 'All';
  loading = false;
  restaurantId!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private menuService: MenuService,
    private restaurantService: RestaurantService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.restaurantId = Number(this.route.snapshot.paramMap.get('restaurantId'));
    this.loadRestaurant();
    this.loadMenuItems();
    this.loadCategories();
  }

  loadRestaurant(): void {
    this.restaurantService.getRestaurantById(this.restaurantId).subscribe({
      next: (response) => {
        this.restaurant = response.data || null;
      },
      error: (error) => {
        this.toastr.error('Failed to load restaurant', 'Error');
        this.router.navigate(['/admin/restaurants']);
      }
    });
  }

  loadMenuItems(): void {
    this.loading = true;
    this.menuService.getAllMenuItemsByRestaurant(this.restaurantId).subscribe({
      next: (response) => {
        this.menuItems = response.data || [];
        this.filteredMenuItems = this.menuItems;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.toastr.error('Failed to load menu items', 'Error');
      }
    });
  }

  loadCategories(): void {
    this.menuService.getCategoriesByRestaurant(this.restaurantId).subscribe({
      next: (response) => {
        this.categories = ['All', ...(response.data || [])];
      },
      error: (error) => {
        console.error('Failed to load categories', error);
      }
    });
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    if (category === 'All') {
      this.filteredMenuItems = this.menuItems;
    } else {
      this.filteredMenuItems = this.menuItems.filter(item => item.category === category);
    }
  }

  deleteMenuItem(menuItem: MenuItem): void {
    if (!confirm(`Are you sure you want to delete ${menuItem.name}?`)) {
      return;
    }

    this.menuService.deleteMenuItem(this.restaurantId,menuItem.id).subscribe({
      next: () => {
        this.toastr.success('Menu item deleted successfully', 'Success');
        this.loadMenuItems();
        this.loadCategories();
      },
      error: (error) => {
        const message = error.error?.message || 'Failed to delete menu item';
        this.toastr.error(message, 'Error');
      }
    });
  }
  getAvailableCount(isAvailable: boolean): number {
    return this.menuItems.filter(item => item.isAvailable === isAvailable).length;
  }
}
