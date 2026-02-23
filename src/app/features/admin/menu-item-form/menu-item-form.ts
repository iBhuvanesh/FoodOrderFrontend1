
// src/app/features/admin/menu-item-form/menu-item-form.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MenuService } from '../../../core/services/menu';
import { RestaurantService } from '../../../core/services/restaurant';
import { Restaurant } from '../../../core/models/restaurant.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-menu-item-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './menu-item-form.html'
})
export class MenuItemFormComponent implements OnInit {
  menuItemForm: FormGroup;
  loading = false;
  isEditMode = false;
  restaurantId!: number;
  menuItemId?: number;
  restaurant: Restaurant | null = null;

  constructor(
    private fb: FormBuilder,
    private menuService: MenuService,
    private restaurantService: RestaurantService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.menuItemForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      description: [''],
      price: ['', [Validators.required, Validators.min(0.01)]],
      category: ['', [Validators.required]],
      imageUrl: [''],
      isAvailable: [true],
      isVegetarian: [false]
    });
  }

  ngOnInit(): void {
    this.restaurantId = Number(this.route.snapshot.paramMap.get('restaurantId'));
    const menuItemId = this.route.snapshot.paramMap.get('menuItemId');

    this.loadRestaurant();

    if (menuItemId) {
      this.isEditMode = true;
      this.menuItemId = Number(menuItemId);
      this.loadMenuItem();
    }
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

  loadMenuItem(): void {
    if (!this.menuItemId) return;

    this.loading = true;
    this.menuService.getMenuItemById(this.menuItemId).subscribe({
      next: (response) => {
        const menuItem = response.data;
        if (menuItem) {
          this.menuItemForm.patchValue({
            name: menuItem.name,
            description: menuItem.description,
            price: menuItem.price,
            category: menuItem.category,
            imageUrl: menuItem.imageUrl,
            isAvailable: menuItem.isAvailable,
            isVegetarian: menuItem.isVegetarian
          });
        }
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.toastr.error('Failed to load menu item', 'Error');
        this.router.navigate(['/admin/restaurants', this.restaurantId, 'menu']);
      }
    });
  }

  onSubmit(): void {
    if (this.menuItemForm.invalid) {
      this.menuItemForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const request = this.isEditMode && this.menuItemId
      ? this.menuService.updateMenuItem(this.restaurantId,this.menuItemId, this.menuItemForm.value)
      : this.menuService.createMenuItem(this.restaurantId, this.menuItemForm.value);

    request.subscribe({
      next: (response) => {
        this.loading = false;
        const message = this.isEditMode ? 'Menu item updated successfully' : 'Menu item created successfully';
        this.toastr.success(message, 'Success');
        this.router.navigate(['/admin/restaurants', this.restaurantId, 'menu']);
      },
      error: (error) => {
        this.loading = false;
        const message = error.error?.message || 'Operation failed';
        this.toastr.error(message, 'Error');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/admin/restaurants', this.restaurantId, 'menu']);
  }

  get f() {
    return this.menuItemForm.controls;
  }
}