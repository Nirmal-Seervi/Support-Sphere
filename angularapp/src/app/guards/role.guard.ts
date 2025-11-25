// src/app/guards/role.guard.ts
import { Injectable } from '@angular/core';
import { CanMatch, Route, UrlSegment, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanMatch {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canMatch(route: Route, segments: UrlSegment[]): boolean {
    const expectedRoles: string[] = route.data?.['roles'] as string[] || [];
    const userRole = this.authService.getRole();

    // NOT LOGGED IN
    if (!this.authService.isUserLoggedIn()) {
      this.router.navigate(['/error']);
      return false;
    }

    // LOGGED IN BUT WRONG ROLE
    if (expectedRoles.length > 0 && (!userRole || !expectedRoles.includes(userRole))) {
      this.router.navigate(['/error']);  // ERROR PAGE TRIGGERED
      return false;
    }

    // ALL GOOD
    return true;
  }
}