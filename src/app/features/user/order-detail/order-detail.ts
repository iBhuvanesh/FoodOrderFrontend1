// src/app/features/user/order-detail/order-detail.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OrderService } from '../../../core/services/order';
import { Order, OrderStatus } from '../../../core/models/order.model';
import { ToastrService } from 'ngx-toastr';
import { LoaderComponent } from '../../../shared/components/loader/loader';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, LoaderComponent],
  templateUrl: './order-detail.html'
})
export class OrderDetailComponent implements OnInit {
  order: Order | null = null;
  loading = false;
  orderId!: number;
  OrderStatus = OrderStatus;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private orderService: OrderService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.orderId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadOrderDetails();
  }

  loadOrderDetails(): void {
    this.loading = true;
    this.orderService.getOrderById(this.orderId).subscribe({
      next: (response) => {
        this.order = response.data || null;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.toastr.error('Failed to load order details', 'Error');
        this.router.navigate(['/user/orders']);
      }
    });
  }

  cancelOrder(): void {
    if (!confirm('Are you sure you want to cancel this order?')) {
      return;
    }

    this.orderService.cancelOrder(this.orderId).subscribe({
      next: (response) => {
        this.toastr.success('Order cancelled successfully', 'Success');
        this.loadOrderDetails();
      },
      error: (error) => {
        const message = error.error?.message || 'Failed to cancel order';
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

  canCancelOrder(status: OrderStatus): boolean {
    return status === OrderStatus.PENDING || status === OrderStatus.CONFIRMED;
  }

  getOrderProgress(status: OrderStatus): number {
    const progressMap: Record<OrderStatus, number> = {
      [OrderStatus.PENDING]: 20,
      [OrderStatus.CONFIRMED]: 40,
      [OrderStatus.PREPARING]: 60,
      [OrderStatus.OUT_FOR_DELIVERY]: 80,
      [OrderStatus.DELIVERED]: 100,
      [OrderStatus.CANCELLED]: 0
    };
    return progressMap[status] || 0;
  }

  getStatusSteps(): { label: string; status: OrderStatus; icon: string }[] {
    return [
      { label: 'Order Placed', status: OrderStatus.PENDING, icon: '📝' },
      { label: 'Confirmed', status: OrderStatus.CONFIRMED, icon: '✅' },
      { label: 'Preparing', status: OrderStatus.PREPARING, icon: '👨‍🍳' },
      { label: 'Out for Delivery', status: OrderStatus.OUT_FOR_DELIVERY, icon: '🚚' },
      { label: 'Delivered', status: OrderStatus.DELIVERED, icon: '📦' }
    ];
  }

  isStepCompleted(step: OrderStatus): boolean {
    if (!this.order) return false;
    
    const statusOrder = [
      OrderStatus.PENDING,
      OrderStatus.CONFIRMED,
      OrderStatus.PREPARING,
      OrderStatus.OUT_FOR_DELIVERY,
      OrderStatus.DELIVERED
    ];
    
    const currentIndex = statusOrder.indexOf(this.order.status);
    const stepIndex = statusOrder.indexOf(step);
    
    return stepIndex <= currentIndex;
  }
}