//src/app/features/admin/dashboard/dashboard.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RestaurantService } from '../../../core/services/restaurant';
import { OrderService } from '../../../core/services/order';
import { Restaurant } from '../../../core/models/restaurant.model';
import { Order, OrderStatus } from '../../../core/models/order.model';
import { ToastrService } from 'ngx-toastr';
import { LoaderComponent } from '../../../shared/components/loader/loader';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, LoaderComponent],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {
  restaurants: Restaurant[] = [];
  recentOrders: Order[] = [];
  loading = false;
  
  stats = {
    totalRestaurants: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalRevenue: 0
  };

  constructor(
    private restaurantService: RestaurantService,
    private orderService: OrderService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;
    
    this.restaurantService.getMyRestaurants().subscribe({
      next: (response) => {
        this.restaurants = response.data || [];
        this.stats.totalRestaurants = this.restaurants.length;
        
        // Load orders for all restaurants
        if (this.restaurants.length > 0) {
          this.loadAllOrders();
        } else {
          this.loading = false;
        }
      },
      error: (error) => {
        this.loading = false;
        this.toastr.error('Failed to load dashboard data', 'Error');
      }
    });
  }

  loadAllOrders(): void {
    const orderRequests = this.restaurants.map(restaurant =>
      this.orderService.getRestaurantOrders(restaurant.id)
    );

    forkJoin(orderRequests).subscribe({
      next: (responses) => {
        const allOrders: Order[] = [];
        responses.forEach(response => {
          if (response.data) {
            allOrders.push(...response.data);
          }
        });

        this.recentOrders = allOrders
          .sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime())
          .slice(0, 5);

        this.calculateStats(allOrders);
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.toastr.error('Failed to load orders', 'Error');
      }
    });
  }

  calculateStats(orders: Order[]): void {
    this.stats.totalOrders = orders.length;
    this.stats.pendingOrders = orders.filter(o => 
      o.status === OrderStatus.PENDING || o.status === OrderStatus.CONFIRMED
    ).length;
    this.stats.totalRevenue = orders
      .filter(o => o.status === OrderStatus.DELIVERED)
      .reduce((sum, order) => sum + order.totalAmount, 0);
  }

  getStatusColor(status: OrderStatus): string {
    const colors: Record<OrderStatus, string> = {
      [OrderStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
      [OrderStatus.CONFIRMED]: 'bg-blue-100 text-blue-800',
      [OrderStatus.PREPARING]: 'bg-purple-100 text-purple-800',
      [OrderStatus.OUT_FOR_DELIVERY]: 'bg-indigo-100 text-indigo-800',
      [OrderStatus.DELIVERED]: 'bg-green-100 text-green-800',
      [OrderStatus.CANCELLED]: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  }
}