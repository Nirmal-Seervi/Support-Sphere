import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Login } from 'src/app/models/login.model';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  
creds: Login = {
  email: '',
  password: ''
};

// UI state
loading = false;
showSuccessToast = false;
showErrorToast = false;
errorMessage = 'Login failed. Please check your credentials.';

constructor(private authService: AuthService , private router :Router) {}

login(form: NgForm) {
  if (form.invalid) return;

  this.loading = true;
  this.showSuccessToast = false;
  this.showErrorToast = false;

  // Call your service. Expect it to return Observable<any>
  this.authService.login(this.creds).subscribe({
    next: (response) => {
      this.loading = false;
      this.showSuccessToast = true;
      console.log(response.token)
      setTimeout(() => (this.showSuccessToast = false), 2000);
      if(this.authService.isManager()){
        console.log("cccc")
        this.router.navigateByUrl('/managerNav')
        this.router.navigate(['/home'])
      }
      if(this.authService.isClient()){
        this.router.navigateByUrl('/clientNav')
        this.router.navigate(['/home'])

      }
      
      // TODO: navigate to dashboard, store token, etc.
    },
    error: (err) => {
      this.loading = false;
      this.errorMessage =
        err?.error?.message || 'Login failed. Please try again.';
      this.showErrorToast = true;
      setTimeout(() => (this.showErrorToast = false), 4000);
    }
  });
}


}
