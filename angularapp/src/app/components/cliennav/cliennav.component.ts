import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cliennav',
  templateUrl: './cliennav.component.html',
  styleUrls: ['./cliennav.component.css']
})
export class CliennavComponent {
  ticketsDropdown = false;
  feedbackDropdown=false;

  clientName: string = " ";
  role: string = " ";

  constructor(private router: Router) {}

  ngOnInit(): void {
  }

  logout(): void {
    this.router.navigate(['/login']);
  }

  navigateToHome(){
    this.router.navigateByUrl('/clientNav')
  }
  navigateToFeedback() {

    this.router.navigateByUrl('client/feedbacks');
        
  }
}



  

