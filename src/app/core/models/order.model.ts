// src/app/core/models/order.model.ts

export enum OrderStatus {
    PENDING = 'PENDING',
    CONFIRMED = 'CONFIRMED',
    PREPARING = 'PREPARING',
    OUT_FOR_DELIVERY = 'OUT_FOR_DELIVERY',
    DELIVERED = 'DELIVERED',
    CANCELLED = 'CANCELLED'
  }
  
  export interface OrderItem {
    id: number;
    menuItemId: number;
    menuItemName: string;
    menuItemImage: string;
    quantity: number;
    price: number;
    subtotal: number;
  }
  
  export interface Order {
    id: number;
    userId: number;
    userName: string;
    restaurantId: number;
    restaurantName: string;
    totalAmount: number;
    status: OrderStatus;
    deliveryAddress: string;
    specialInstructions: string;
    orderDate: Date;
    updatedAt: Date;
    items: OrderItem[];
  }
  
  export interface OrderRequest {
    restaurantId: number;
    items: OrderItemRequest[];
    deliveryAddress: string;
    specialInstructions?: string;
  }
  
  export interface OrderItemRequest {
    menuItemId: number;
    quantity: number;
  }