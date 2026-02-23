// src/app/core/services/order.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Order, OrderRequest, OrderStatus } from '../models/order.model';
import { ApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = `${environment.apiUrl}/${environment.apiVersion}/orders`;

  constructor(private http: HttpClient) {}

  createOrder(request: OrderRequest): Observable<ApiResponse<Order>> {
    return this.http.post<ApiResponse<Order>>(this.apiUrl, request);
  }

  getMyOrders(): Observable<ApiResponse<Order[]>> {
    return this.http.get<ApiResponse<Order[]>>(`${this.apiUrl}/my-orders`);
  }

  getOrderById(id: number): Observable<ApiResponse<Order>> {
    return this.http.get<ApiResponse<Order>>(`${this.apiUrl}/${id}`);
  }

  getRestaurantOrders(restaurantId: number): Observable<ApiResponse<Order[]>> {
    return this.http.get<ApiResponse<Order[]>>(`${this.apiUrl}/restaurant/${restaurantId}`);
  }

  getRestaurantOrdersByStatus(restaurantId: number, status: OrderStatus): Observable<ApiResponse<Order[]>> {
    return this.http.get<ApiResponse<Order[]>>(`${this.apiUrl}/restaurant/${restaurantId}/status/${status}`);
  }

  updateOrderStatus(orderId: number, status: OrderStatus): Observable<ApiResponse<Order>> {
    const params = new HttpParams().set('status', status);
    return this.http.put<ApiResponse<Order>>(`${this.apiUrl}/${orderId}/status`, null, { params });
  }

  cancelOrder(orderId: number): Observable<ApiResponse<Order>> {
    return this.http.put<ApiResponse<Order>>(`${this.apiUrl}/${orderId}/cancel`, null);
  }
}