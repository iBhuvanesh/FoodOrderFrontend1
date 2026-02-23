
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OrderService } from '../../../core/services/order';
import { RestaurantService } from '../../../core/services/restaurant';
import { Order, OrderStatus } from '../../../core/models/order.model';
import { Restaurant } from '../../../core/models/restaurant.model';
import { ToastrService } from 'ngx-toastr';
import { LoaderComponent } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-order-management',
  standalone: true,
  imports: [CommonModule, RouterLink, LoaderComponent],
  templateUrl: './order-management.html'
})
export class OrderManagementComponent implements OnInit {
  restaurant: Restaurant | null = null;
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  loading = false;
  restaurantId!: number;
  selectedStatus: OrderStatus | 'ALL' = 'ALL';
  OrderStatus = OrderStatus;

  statusOptions: (OrderStatus | 'ALL')[] = [
    'ALL',
    OrderStatus.PENDING,
    OrderStatus.CONFIRMED,
    OrderStatus.PREPARING,
    OrderStatus.OUT_FOR_DELIVERY,
    OrderStatus.DELIVERED,
    OrderStatus.CANCELLED
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private orderService: OrderService,
    private restaurantService: RestaurantService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.restaurantId = Number(this.route.snapshot.paramMap.get('restaurantId'));
    this.loadRestaurant();
    this.loadOrders();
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

  loadOrders(): void {
    this.loading = true;
    this.orderService.getRestaurantOrders(this.restaurantId).subscribe({
      next: (response) => {
        this.orders = response.data || [];
        this.filterOrders();
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.toastr.error('Failed to load orders', 'Error');
      }
    });
  }

  filterOrders(): void {
    if (this.selectedStatus === 'ALL') {
      this.filteredOrders = this.orders;
    } else {
      this.filteredOrders = this.orders.filter(order => order.status === this.selectedStatus);
    }
  }

  selectStatus(status: OrderStatus | 'ALL'): void {
    this.selectedStatus = status;
    this.filterOrders();
  }

  updateOrderStatus(order: Order, newStatus: OrderStatus): void {
    this.orderService.updateOrderStatus(order.id, newStatus).subscribe({
      next: (response) => {
        this.toastr.success('Order status updated successfully', 'Success');
        this.loadOrders();
      },
      error: (error) => {
        const message = error.error?.message || 'Failed to update order status';
        this.toastr.error(message, 'Error');
      }
    });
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

  getNextStatus(currentStatus: OrderStatus): OrderStatus | null {
    const statusFlow: Record<OrderStatus, OrderStatus | null> = {
      [OrderStatus.PENDING]: OrderStatus.CONFIRMED,
      [OrderStatus.CONFIRMED]: OrderStatus.PREPARING,
      [OrderStatus.PREPARING]: OrderStatus.OUT_FOR_DELIVERY,
      [OrderStatus.OUT_FOR_DELIVERY]: OrderStatus.DELIVERED,
      [OrderStatus.DELIVERED]: null,
      [OrderStatus.CANCELLED]: null
    };
    return statusFlow[currentStatus];
  }

  canUpdateStatus(status: OrderStatus): boolean {
    return status !== OrderStatus.DELIVERED && status !== OrderStatus.CANCELLED;
  }

  getOrderStats() {
    return {
      total: this.orders.length,
      pending: this.orders.filter(o => o.status === OrderStatus.PENDING).length,
      confirmed: this.orders.filter(o => o.status === OrderStatus.CONFIRMED).length,
      preparing: this.orders.filter(o => o.status === OrderStatus.PREPARING).length,
      outForDelivery: this.orders.filter(o => o.status === OrderStatus.OUT_FOR_DELIVERY).length,
      delivered: this.orders.filter(o => o.status === OrderStatus.DELIVERED).length,
      cancelled: this.orders.filter(o => o.status === OrderStatus.CANCELLED).length,
      totalRevenue: this.orders
        .filter(o => o.status === OrderStatus.DELIVERED)
        .reduce((sum, order) => sum + order.totalAmount, 0)
    };
  }
}
