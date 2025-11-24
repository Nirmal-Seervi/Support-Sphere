import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-cliennav',
  templateUrl: './cliennav.component.html',
  styleUrls: ['./cliennav.component.css']
})
export class CliennavComponent {

  feedbackDropdown = false;


  clientName: string = " ";
  role: string = " ";

  constructor(private router: Router, private authService:AuthService) {}

  ngOnInit(): void {
    // Fetch client name and role from localStorage (set during login)
    this.clientName = localStorage.getItem('username').split('@')[0] || 'Clientname';
    this.role = localStorage.getItem('role') || 'Client';
  }

  logout(): void {
    // Clear session and redirect to login
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  navigateToHome(){
    this.router.navigateByUrl('/clientNav')
  }

  navigateToTickets() {
    this.router.navigateByUrl('client/ticketsview')
    }

  navigateToAgents() {
      this.router.navigateByUrl('client/ticketsview');
      }
    navigateToFeedback() {
       console.log(this.authService.getAuthenticatedUserId());
        this.router.navigateByUrl('client/feedbacks/'+this.authService.getAuthenticatedUserId());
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




  

