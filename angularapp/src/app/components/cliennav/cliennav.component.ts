import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cliennav',
  templateUrl: './cliennav.component.html',
  styleUrls: ['./cliennav.component.css']
})
export class CliennavComponent {
  



  feedbackDropdown = false;


  clientName: string = " ";
  role: string = " ";

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Fetch client name and role from localStorage (set during login)
    this.clientName = localStorage.getItem('clientName') || 'Clientname';
    this.role = localStorage.getItem('role') || 'Client';
  }

  logout(): void {
    // Clear session and redirect to login
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  navigateToHome(){
    this.router.navigateByUrl('client/home')
  }

  navigateToTickets() {
    this.router.navigateByUrl('client/ticketsview')
    }

  navigateToAgents() {
      this.router.navigateByUrl('client/agentsview');
      }

  navigateToFeedback() 
  {
      this.router.navigateByUrl('client/feedbacks');
  }
      

  ticketsDropdown : boolean= false;
  private timer: any;

  showDropdown() {
    this.ticketsDropdown = true;

    // Auto-close after 2 seconds
    this.timer = setTimeout(() => {
      this.ticketsDropdown = false;
    }, 4000);
  }

  hideDropdown() {
    this.ticketsDropdown = false;
    if (this.timer) {
      //clearTimeout(this.timer);
    }
  }
}




  

