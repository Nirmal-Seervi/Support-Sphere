import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-m-nav',
  templateUrl: './m-nav.component.html',
  styleUrls: ['./m-nav.component.css']
})
export class MNavComponent {
  AgentsDropdown = false;
  managerName = "managerName"

  constructor(private router: Router) {}
  ngOnInit(): void {
    this.managerName = localStorage.getItem('username').split('@')[0] || 'Manager';
  }

  // Show dropdown on mouse enter
  showDropdown() {
    this.AgentsDropdown = true;
  }

  // Hide dropdown on mouse leave
  hideDropdown() {
    this.AgentsDropdown = false;
  }

  // Simple logout
  logout() {
    // Optional: clear any stored data
    // localStorage.clear();
    this.router.navigate(['/login']);
  }
}

