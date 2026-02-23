// src/app/features/user/cart/cart.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../core/services/cart';
import { OrderService } from '../../../core/services/order';
import { Cart, CartItem } from '../../../core/models/cart.model';
import { OrderRequest } from '../../../core/models/order.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.html'
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  deliveryAddress = '';
  specialInstructions = '';
  loading = false;
  showCheckoutForm = false;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cart => {
      this.cart = cart;
    });
  }

  updateQuantity(item: CartItem, change: number): void {
    const newQuantity = item.quantity + change;
    if (newQuantity > 0) {
      this.cartService.updateQuantity(item.menuItem.id, newQuantity);
    }
  }

  removeItem(item: CartItem): void {
    if (confirm(`Remove ${item.menuItem.name} from cart?`)) {
      this.cartService.removeFromCart(item.menuItem.id);
      this.toastr.success('Item removed from cart', 'Success');
    }
  }

  clearCart(): void {
    if (confirm('Are you sure you want to clear the cart?')) {
      this.cartService.clearCart();
      this.toastr.success('Cart cleared', 'Success');
    }
  }

  toggleCheckoutForm(): void {
    this.showCheckoutForm = !this.showCheckoutForm;
  }

  placeOrder(): void {
    if (!this.cart) return;

    if (!this.deliveryAddress.trim()) {
      this.toastr.error('Please enter delivery address', 'Error');
      return;
    }

    this.loading = true;

    const orderRequest: OrderRequest = {
      restaurantId: this.cart.restaurantId,
      items: this.cart.items.map(item => ({
        menuItemId: item.menuItem.id,
        quantity: item.quantity
      })),
      deliveryAddress: this.deliveryAddress,
      specialInstructions: this.specialInstructions
    };

    this.orderService.createOrder(orderRequest).subscribe({
      next: (response) => {
        this.loading = false;
        this.toastr.success('Order placed successfully!', 'Success');
        this.cartService.clearCart();
        this.router.navigate(['/user/orders', response.data?.id]);
      },
      error: (error) => {
        this.loading = false;
        const message = error.error?.message || 'Failed to place order';
        this.toastr.error(message, 'Error');
      }
    });
  }

  continueShopping(): void {
    this.router.navigate(['/user/restaurants']);
  }
}
