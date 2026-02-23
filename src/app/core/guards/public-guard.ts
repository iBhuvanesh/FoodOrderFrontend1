// src/app/core/guards/public.guard.ts

import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth';
import { Role } from '../models/user.model';

export const publicGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // If user is already logged in, redirect to appropriate dashboard
  if (authService.isAuthenticated) {
    const currentUser = authService.currentUserValue;
    
    if (currentUser?.role === Role.RESTAURANT_ADMIN) {
      router.navigate(['/admin/dashboard']);
    } else {
      router.navigate(['/user/restaurants']);
    }
    
    return false;
  }

  return true;
};