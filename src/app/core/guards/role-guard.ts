// src/app/core/guards/role.guard.ts

import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth';
import { Role } from '../models/user.model';

export const roleGuard = (allowedRoles: Role[]): CanActivateFn => {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    // Check if user is authenticated
    if (!authService.isAuthenticated) {
      router.navigate(['/auth/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }

    // Check if user has required role
    const currentUser = authService.currentUserValue;
    if(!currentUser){
      router.navigate(['/auth/login'])
    }
    if (currentUser && allowedRoles.includes(currentUser.role)) {
      return true;
    }

    // Role not authorized - redirect based on user role
    if (currentUser?.role === Role.USER) {
      router.navigate(['/user/restaurants']);
    } else if (currentUser?.role === Role.RESTAURANT_ADMIN) {
      router.navigate(['/admin/dashboard']);
    } else {
      router.navigate(['/auth/login']);
    }
    
    return false;
  };
};