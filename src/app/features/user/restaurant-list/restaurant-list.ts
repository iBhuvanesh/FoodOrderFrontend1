// src/app/features/user/restaurant-list/restaurant-list.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RestaurantService } from '../../../core/services/restaurant';
import { Restaurant } from '../../../core/models/restaurant.model';
import { ToastrService } from 'ngx-toastr';
import { LoaderComponent } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-restaurant-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, LoaderComponent],
  templateUrl: './restaurant-list.html'
})
export class RestaurantListComponent implements OnInit {
  restaurants: Restaurant[] = [];
  filteredRestaurants: Restaurant[] = [];
  loading = false;
  searchKeyword = '';

  constructor(
    private restaurantService: RestaurantService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadRestaurants();
  }

  loadRestaurants(): void {
    this.loading = true;
    this.restaurantService.getAllActiveRestaurants().subscribe({
      next: (response) => {
        this.restaurants = response.data || [];
        this.filteredRestaurants = this.restaurants;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.toastr.error('Failed to load restaurants', 'Error');
      }
    });
  }

  searchRestaurants(): void {
    if (!this.searchKeyword.trim()) {
      this.filteredRestaurants = this.restaurants;
      return;
    }

    this.loading = true;
    this.restaurantService.searchRestaurants(this.searchKeyword).subscribe({
      next: (response) => {
        this.filteredRestaurants = response.data || [];
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.toastr.error('Search failed', 'Error');
      }
    });
  }

  clearSearch(): void {
    this.searchKeyword = '';
    this.filteredRestaurants = this.restaurants;
  }

  getStarRating(rating: number): string[] {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push('full');
    }
    if (hasHalfStar) {
      stars.push('half');
    }
    while (stars.length < 5) {
      stars.push('empty');
    }
    return stars;
  }
}
