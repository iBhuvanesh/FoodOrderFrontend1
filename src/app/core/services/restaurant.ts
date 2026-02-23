// src/app/core/services/restaurant.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Restaurant, RestaurantRequest } from '../models/restaurant.model';
import { ApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {
  private apiUrl = `${environment.apiUrl}/${environment.apiVersion}/restaurants`;

  constructor(private http: HttpClient) {}

  createRestaurant(request: RestaurantRequest): Observable<ApiResponse<Restaurant>> {
    return this.http.post<ApiResponse<Restaurant>>(this.apiUrl, request);
  }

  getAllActiveRestaurants(): Observable<ApiResponse<Restaurant[]>> {
    return this.http.get<ApiResponse<Restaurant[]>>(this.apiUrl);
  }

  getRestaurantById(id: number): Observable<ApiResponse<Restaurant>> {
    return this.http.get<ApiResponse<Restaurant>>(`${this.apiUrl}/${id}`);
  }

  getMyRestaurants(): Observable<ApiResponse<Restaurant[]>> {
    return this.http.get<ApiResponse<Restaurant[]>>(`${this.apiUrl}/my-restaurants`);
  }

  searchRestaurants(keyword: string): Observable<ApiResponse<Restaurant[]>> {
    return this.http.get<ApiResponse<Restaurant[]>>(`${this.apiUrl}/search`, {
      params: { keyword }
    });
  }

  getTopRatedRestaurants(): Observable<ApiResponse<Restaurant[]>> {
    return this.http.get<ApiResponse<Restaurant[]>>(`${this.apiUrl}/top-rated`);
  }

  updateRestaurant(id: number, request: RestaurantRequest): Observable<ApiResponse<Restaurant>> {
    return this.http.put<ApiResponse<Restaurant>>(`${this.apiUrl}/${id}`, request);
  }

  deleteRestaurant(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }
}