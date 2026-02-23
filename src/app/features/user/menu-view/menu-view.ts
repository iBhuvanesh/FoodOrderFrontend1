
// src/app/features/user/menu-view/menu-view.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuService } from '../../../core/services/menu';
import { RestaurantService } from '../../../core/services/restaurant';
import { CartService } from '../../../core/services/cart';
import { MenuItem } from '../../../core/models/menu-item.model';
import { Restaurant } from '../../../core/models/restaurant.model';
import { ToastrService } from 'ngx-toastr';
import { LoaderComponent } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-menu-view',
  standalone: true,
  imports: [CommonModule, LoaderComponent],
  templateUrl: './menu-view.html'
})
export class MenuViewComponent implements OnInit {
  restaurant: Restaurant | null = null;
  menuItems: MenuItem[] = [];
  filteredMenuItems: MenuItem[] = [];
  categories: string[] = [];
  selectedCategory: string = 'All';
  loading = false;
  restaurantId!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private menuService: MenuService,
    private restaurantService: RestaurantService,
    private cartService: CartService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.restaurantId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadRestaurantDetails();
    this.loadMenuItems();
    this.loadCategories();
  }

  loadRestaurantDetails(): void {
    this.restaurantService.getRestaurantById(this.restaurantId).subscribe({
      next: (response) => {
        this.restaurant = response.data || null;
      },
      error: (error) => {
        this.toastr.error('Failed to load restaurant details', 'Error');
        this.router.navigate(['/user/restaurants']);
      }
    });
  }

  loadMenuItems(): void {
    this.loading = true;
    this.menuService.getMenuItemsByRestaurant(this.restaurantId).subscribe({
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

  addToCart(menuItem: MenuItem): void {
    this.cartService.addToCart(menuItem, 1);
    this.toastr.success(`${menuItem.name} added to cart`, 'Success');
  }

  goToCart(): void {
    this.router.navigate(['/user/cart']);
  }

  get cartCount(): number {
    return this.cartService.itemCount;
  }
}
