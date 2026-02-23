// src/app/core/models/cart.model.ts

import { MenuItem } from './menu-item.model';

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  subtotal: number;
}

export interface Cart {
  restaurantId: number;
  restaurantName: string;
  items: CartItem[];
  totalAmount: number;
  itemCount: number;
}