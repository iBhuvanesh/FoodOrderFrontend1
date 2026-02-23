// src/app/core/services/auth.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { LoginRequest, RegisterRequest, JwtResponse, Role } from '../models/user.model';
import { ApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/${environment.apiVersion}/auth`;
  private currentUserSubject = new BehaviorSubject<JwtResponse | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    // CHANGE: Use sessionStorage instead of localStorage for auto-logout on browser close
    const savedUser = sessionStorage.getItem('currentUser');
    if (savedUser) {
      try {
        this.currentUserSubject.next(JSON.parse(savedUser));
      } catch (e) {
        console.error('Error parsing saved user', e);
        this.clearStorage();
      }
    }
  }

  register(registerRequest: RegisterRequest): Observable<ApiResponse<JwtResponse>> {
    return this.http.post<ApiResponse<JwtResponse>>(`${this.apiUrl}/register`, registerRequest)
      .pipe(
        tap(response => {
          if (response.success && response.data) {
            this.setCurrentUser(response.data);
            this.redirectAfterLogin(response.data.role);
          }
        })
      );
  }

  login(loginRequest: LoginRequest): Observable<ApiResponse<JwtResponse>> {
    return this.http.post<ApiResponse<JwtResponse>>(`${this.apiUrl}/login`, loginRequest)
      .pipe(
        tap(response => {
          if (response.success && response.data) {
            this.setCurrentUser(response.data);
            this.redirectAfterLogin(response.data.role);
          }
        })
      );
  }

  logout(): void {
    this.clearStorage();
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  private setCurrentUser(user: JwtResponse): void {
    // CHANGE: Store in sessionStorage instead of localStorage
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    sessionStorage.setItem('token', user.token);
    this.currentUserSubject.next(user);
  }

  private clearStorage(): void {
    // CHANGE: Clear both localStorage and sessionStorage
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
  }

  private redirectAfterLogin(role: Role): void {
    if (role === Role.RESTAURANT_ADMIN) {
      this.router.navigate(['/admin/dashboard']);
    } else if (role === Role.USER) {
      this.router.navigate(['/user/restaurants']);
    }
  }

  get currentUserValue(): JwtResponse | null {
    return this.currentUserSubject.value;
  }

  get isAuthenticated(): boolean {
    return !!this.currentUserValue && !!this.getToken();
  }

  get isRestaurantAdmin(): boolean {
    return this.currentUserValue?.role === Role.RESTAURANT_ADMIN;
  }

  get isUser(): boolean {
    return this.currentUserValue?.role === Role.USER;
  }

  getToken(): string | null {
    // CHANGE: Check sessionStorage instead of localStorage
    return sessionStorage.getItem('token');
  }
}