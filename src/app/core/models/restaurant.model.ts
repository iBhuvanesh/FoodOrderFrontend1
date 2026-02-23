// src/app/core/models/restaurant.model.ts

export interface Restaurant {
    id: number;
    ownerId: number;
    ownerName: string;
    name: string;
    description: string;
    address: string;
    phoneNumber: string;
    openingTime: string;
    closingTime: string;
    isActive: boolean;
    rating: number;
    imageUrl: string;
    totalMenuItems: number;
    createdAt: Date;
    updatedAt: Date;
  }
  
  export interface RestaurantRequest {
    name: string;
    description: string;
    address: string;
    phoneNumber: string;
    openingTime: string;
    closingTime: string;
    imageUrl?: string;
  }