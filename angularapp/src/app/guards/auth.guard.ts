import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
 
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
 
  const expectedRole = route.data['role'];
  const userRole = authService.getRole();
 
 
  // Check role-based access
  if (expectedRole && userRole !== expectedRole) {
    const errorObj = {
      status: '403 Forbidden',
      message: 'You are not authorized to access this page!'
    };
    router.navigate(['/error'], { state: { error: errorObj } });
    return false;
  }
 
  return true;
}