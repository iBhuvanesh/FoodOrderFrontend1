// src/app/features/admin/restaurant-management/restaurant-management.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RestaurantService } from '../../../core/services/restaurant';
import { Restaurant } from '../../../core/models/restaurant.model';
import { ToastrService } from 'ngx-toastr';
import { LoaderComponent } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-restaurant-management',
  standalone: true,
  imports: [CommonModule, RouterLink, LoaderComponent],
  templateUrl: './restaurant-management.html'
})
export class RestaurantManagementComponent implements OnInit {
  restaurants: Restaurant[] = [];
  loading = false;

  constructor(
    private restaurantService: RestaurantService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadRestaurants();
  }

  loadRestaurants(): void {
    this.loading = true;
    this.restaurantService.getMyRestaurants().subscribe({
      next: (response) => {
        this.restaurants = response.data || [];
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.toastr.error('Failed to load restaurants', 'Error');
      }
    });
  }

  deleteRestaurant(restaurant: Restaurant): void {
    if (!confirm(`Are you sure you want to delete ${restaurant.name}?`)) {
      return;
    }

    this.restaurantService.deleteRestaurant(restaurant.id).subscribe({
      next: () => {
        this.toastr.success('Restaurant deleted successfully', 'Success');
        this.loadRestaurants();
      },
      error: (error) => {
        const message = error.error?.message || 'Failed to delete restaurant';
        this.toastr.error(message, 'Error');
      }
    });
  }
}
