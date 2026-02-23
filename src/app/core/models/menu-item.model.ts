// src/app/core/models/menu-item.model.ts

export interface MenuItem {
    id: number;
    restaurantId: number;
    restaurantName: string;
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl: string;
    isAvailable: boolean;
    isVegetarian: boolean;
    createdAt: Date;
    updatedAt: Date;
  }
  
  export interface MenuItemRequest {
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl?: string;
    isAvailable: boolean;
    isVegetarian: boolean;
  }