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

  roles = ['Client', 'Manager'];


  constructor(private authService :AuthService, private router:Router){}

  register(form: NgForm) {
    if(form.invalid){
      return
    }
    else{
      this.user = form.value
    this.authService.register(this.user).subscribe(data=>{
      console.log(data);
    })
  }
  }
 



}
