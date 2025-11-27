import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-error',
  templateUrl: './error.component.html',
  styleUrls: ['./error.component.css']
})
export class ErrorComponent {
  constructor(private router: Router, private authService: AuthService) {}

  goHome() {
    const role = this.authService.getRole();
    if (role === 'Manager') {
      this.router.navigate(['/managerNav']);
    } else if (role === 'Client') {
      this.router.navigate(['/clientNav']);
    } else {
      this.router.navigate(['/login']);
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}