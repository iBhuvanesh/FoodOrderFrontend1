// src/app/core/services/menu.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MenuItem, MenuItemRequest } from '../models/menu-item.model';
import { ApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private apiUrl = `${environment.apiUrl}/${environment.apiVersion}/menu-items`;

  constructor(private http: HttpClient) {}

  createMenuItem(restaurantId: number, request: MenuItemRequest): Observable<ApiResponse<MenuItem>> {
    return this.http.post<ApiResponse<MenuItem>>(`${this.apiUrl}/restaurant/${restaurantId}`, request);
  }

  getMenuItemsByRestaurant(restaurantId: number): Observable<ApiResponse<MenuItem[]>> {
    return this.http.get<ApiResponse<MenuItem[]>>(`${this.apiUrl}/restaurant/${restaurantId}`);
  }

  getAllMenuItemsByRestaurant(restaurantId: number): Observable<ApiResponse<MenuItem[]>> {
    return this.http.get<ApiResponse<MenuItem[]>>(`${this.apiUrl}/restaurant/${restaurantId}/all`);
  }

  getMenuItemById(id: number): Observable<ApiResponse<MenuItem>> {
    return this.http.get<ApiResponse<MenuItem>>(`${this.apiUrl}/${id}`);
  }

  getMenuItemsByCategory(restaurantId: number, category: string): Observable<ApiResponse<MenuItem[]>> {
    return this.http.get<ApiResponse<MenuItem[]>>(`${this.apiUrl}/restaurant/${restaurantId}/category/${category}`);
  }

  getCategoriesByRestaurant(restaurantId: number): Observable<ApiResponse<string[]>> {
    return this.http.get<ApiResponse<string[]>>(`${this.apiUrl}/restaurant/${restaurantId}/categories`);
  }

  getVegetarianItems(restaurantId: number): Observable<ApiResponse<MenuItem[]>> {
    return this.http.get<ApiResponse<MenuItem[]>>(`${this.apiUrl}/restaurant/${restaurantId}/vegetarian`);
  }

  updateMenuItem(restaurantId: number, menuItemId: number, request: MenuItemRequest) {
  return this.http.put(`${this.apiUrl}/${restaurantId}/${menuItemId}`, request);
}
deleteMenuItem(restaurantId: number, menuItemId: number) {
  return this.http.delete(`${this.apiUrl}/${restaurantId}/${menuItemId}`);
}
}