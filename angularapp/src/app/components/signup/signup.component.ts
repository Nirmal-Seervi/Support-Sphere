import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from 'src/app/models/user.model';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent  {

  user: User = {
    email: '',
    password: '',
    username: '',
    mobileNumber: '',
    userRole: ''
  };

  roles = ['Client','Manager']; 

  loading = false;
  showSuccessToast = false;
  showErrorToast = false;
  errorMessage = 'Registration failed. Please try again.';

  constructor(private service: AuthService) {}

  register(form: NgForm) {
    if (form.invalid) return;

    this.loading = true;
    this.showSuccessToast = false;
    this.showErrorToast = false;

    // Call API
    this.service.register(this.user).subscribe({
      next: (res) => {
        this.loading = false;
        this.showSuccessToast = true;
        setTimeout(() => (this.showSuccessToast = false), 3000);
        // Optional: reset or navigate
        // form.resetForm();
        // this.router.navigate(['/login']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err?.error?.message || 'Registration failed. Please check your details.';
        this.showErrorToast = true;
        setTimeout(() => (this.showErrorToast = false), 4000);
      }
    });
  }

 



}
