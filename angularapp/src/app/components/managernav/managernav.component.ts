import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-managernav',
  templateUrl: './managernav.component.html',
  styleUrls: ['./managernav.component.css']
})
export class ManagernavComponent{
  AgentsDropdown = false;

  constructor(private route:Router){}
  navigate(event:any){
    let router=event.target.value;
    this.route.navigate([router])
  }

  logout(): void {
    this.route.navigate(['/login']);
  }

  

}
