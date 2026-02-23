// src/app/core/services/cart.service.ts

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cart, CartItem } from '../models/cart.model';
import { MenuItem } from '../models/menu-item.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<Cart | null>(null);
  public cart$ = this.cartSubject.asObservable();

  constructor() {
    // Load cart from memory (in-memory only, no localStorage)
    const savedCart = this.getCartFromMemory();
    if (savedCart) {
      this.cartSubject.next(savedCart);
    }
  }

  private cartData: Cart | null = null;

  private getCartFromMemory(): Cart | null {
    return this.cartData;
  }

  private saveCartToMemory(cart: Cart | null): void {
    this.cartData = cart;
  }

  addToCart(menuItem: MenuItem, quantity: number = 1): void {
    let cart = this.cartSubject.value;

    if (!cart) {
      // Create new cart
      cart = {
        restaurantId: menuItem.restaurantId,
        restaurantName: menuItem.restaurantName,
        items: [],
        totalAmount: 0,
        itemCount: 0
      };
    } else if (cart.restaurantId !== menuItem.restaurantId) {
      // Different restaurant - confirm clear
      if (!confirm('Your cart contains items from another restaurant. Do you want to clear it?')) {
        return;
      }
      // Clear cart
      cart = {
        restaurantId: menuItem.restaurantId,
        restaurantName: menuItem.restaurantName,
        items: [],
        totalAmount: 0,
        itemCount: 0
      };
    }

    // Check if item already exists
    const existingItem = cart.items.find(item => item.menuItem.id === menuItem.id);

    if (existingItem) {
      existingItem.quantity += quantity;
      existingItem.subtotal = existingItem.quantity * existingItem.menuItem.price;
    } else {
      const cartItem: CartItem = {
        menuItem,
        quantity,
        subtotal: menuItem.price * quantity
      };
      cart.items.push(cartItem);
    }

    this.updateCartTotals(cart);
    this.saveCartToMemory(cart);
    this.cartSubject.next(cart);
  }

  removeFromCart(menuItemId: number): void {
    const cart = this.cartSubject.value;
    if (!cart) return;

    cart.items = cart.items.filter(item => item.menuItem.id !== menuItemId);

    if (cart.items.length === 0) {
      this.clearCart();
    } else {
      this.updateCartTotals(cart);
      this.saveCartToMemory(cart);
      this.cartSubject.next(cart);
    }
  }

  updateQuantity(menuItemId: number, quantity: number): void {
    const cart = this.cartSubject.value;
    if (!cart) return;

    const item = cart.items.find(item => item.menuItem.id === menuItemId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(menuItemId);
      } else {
        item.quantity = quantity;
        item.subtotal = item.quantity * item.menuItem.price;
        this.updateCartTotals(cart);
        this.saveCartToMemory(cart);
        this.cartSubject.next(cart);
      }
    }
  }

  clearCart(): void {
    this.saveCartToMemory(null);
    this.cartSubject.next(null);
  }

  private updateCartTotals(cart: Cart): void {
    cart.totalAmount = cart.items.reduce((sum, item) => sum + item.subtotal, 0);
    cart.itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  get currentCart(): Cart | null {
    return this.cartSubject.value;
  }

  get itemCount(): number {
    return this.cartSubject.value?.itemCount || 0;
  }
}