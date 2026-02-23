// src/app/features/admin/restaurant-form/restaurant-form.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RestaurantService } from '../../../core/services/restaurant';
import { Restaurant } from '../../../core/models/restaurant.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-restaurant-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './restaurant-form.html'
})
export class RestaurantFormComponent implements OnInit {
  restaurantForm: FormGroup;
  loading = false;
  isEditMode = false;
  restaurantId?: number;

  constructor(
    private fb: FormBuilder,
    private restaurantService: RestaurantService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.restaurantForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      description: [''],
      address: ['', [Validators.required, Validators.maxLength(255)]],
      phoneNumber: ['', [Validators.pattern(/^[0-9]{10}$/)]],
      openingTime: ['', Validators.required],
      closingTime: ['', Validators.required],
      imageUrl: ['']
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.restaurantId = Number(id);
      this.loadRestaurant();
    }
  }

  loadRestaurant(): void {
    if (!this.restaurantId) return;

    this.loading = true;
    this.restaurantService.getRestaurantById(this.restaurantId).subscribe({
      next: (response) => {
        const restaurant = response.data;
        if (restaurant) {
          this.restaurantForm.patchValue({
            name: restaurant.name,
            description: restaurant.description,
            address: restaurant.address,
            phoneNumber: restaurant.phoneNumber,
            openingTime: restaurant.openingTime,
            closingTime: restaurant.closingTime,
            imageUrl: restaurant.imageUrl
          });
        }
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.toastr.error('Failed to load restaurant', 'Error');
        this.router.navigate(['/admin/restaurants']);
      }
    });
  }

  onSubmit(): void {
    if (this.restaurantForm.invalid) {
      this.restaurantForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const request = this.isEditMode && this.restaurantId
      ? this.restaurantService.updateRestaurant(this.restaurantId, this.restaurantForm.value)
      : this.restaurantService.createRestaurant(this.restaurantForm.value);

    request.subscribe({
      next: (response) => {
        this.loading = false;
        const message = this.isEditMode ? 'Restaurant updated successfully' : 'Restaurant created successfully';
        this.toastr.success(message, 'Success');
        this.router.navigate(['/admin/restaurants']);
      },
      error: (error) => {
        this.loading = false;
        const message = error.error?.message || 'Operation failed';
        this.toastr.error(message, 'Error');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/admin/restaurants']);
  }

  get f() {
    return this.restaurantForm.controls;
  }
}
