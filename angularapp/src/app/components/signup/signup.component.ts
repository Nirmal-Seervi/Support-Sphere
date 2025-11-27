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
export class SignupComponent {

  user: User = {
    email: '',
    password: '',
    username: '',
    mobileNumber: '',
    userRole: ''
  };

  roles = ['Client', 'Manager'];

  // OTP Flow States
  otpSent = false;
  otp = '';
  loading = false;
  verifying = false;
  resending = false;

  // Toast
  showSuccessToast = false;
  showErrorToast = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  // STEP 1: Send OTP
  sendOtp(form: NgForm) {
    if (form.invalid) return;

    this.loading = true;
    this.showErrorToast = false;

    this.authService.sendRegistrationOtp(this.user).subscribe({
      next: (res: any) => {
        this.loading = false;
        this.otpSent = true;
        this.showToast('success', res.message || 'OTP sent to your email!');
      },
      error: (err) => {
        this.loading = false;
        this.showToast('error', err.error?.error || 'Failed to send OTP. Try again.');
      }
    });
  }

  // STEP 2: Verify OTP
  verifyOtp() {
    if (!this.otp || this.otp.length !== 6) {
      this.showToast('error', 'Please enter a valid 6-digit OTP');
      return;
    }

    this.verifying = true;

    this.authService.verifyRegistrationOtp(this.user.email, this.otp).subscribe({
      next: (res: any) => {
        this.verifying = false;
        this.showToast('success', res.message || 'Registration successful! Redirecting...');

        // Optional: auto login or redirect
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        this.verifying = false;
        this.showToast('error', err.error?.error || 'Invalid or expired OTP');
      }
    });
  }

  // Resend OTP
  resendOtp() {
    this.resending = true;
    this.authService.sendRegistrationOtp(this.user).subscribe({
      next: () => {
        this.resending = false;
        this.showToast('success', 'OTP resent successfully!');
      },
      error: () => {
        this.resending = false;
        this.showToast('error', 'Failed to resend OTP');
      }
    });
  }

  // Helper: Show Toast
  private showToast(type: 'success' | 'error', message: string) {
    if (type === 'success') {
      this.successMessage = message;
      this.showSuccessToast = true;
      setTimeout(() => this.showSuccessToast = false, 4000);
    } else {
      this.errorMessage = message;
      this.showErrorToast = true;
      setTimeout(() => this.showErrorToast = false, 5000);
    }
  }
}