import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-managernav',
  templateUrl: './managernav.component.html',
  styleUrls: ['./managernav.component.css']
})
export class ManagernavComponent{
  constructor(private route:Router){}
  navigate(event:any){
    let router=event.target.value;
    this.route.navigate([router])
    

  }

  // username :  string = '';
  // role : string = '';

  // constructor(private router:Router)
  // {

  // }
  // ngOnInit(): void {

  //   const userData = JSON.parse(localStorage.getItem('manager') || '{}');
  //   this.username = userData.username;
  //   this.role = userData.role;

  // }

  // logout() : void
  // {
  //   localStorage.clear();
  //   this.router.navigate(['/login']);
  // }



  

}
