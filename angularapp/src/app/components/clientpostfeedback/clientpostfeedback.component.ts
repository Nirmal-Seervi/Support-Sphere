import { Component, Input, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CreateFeedbackRequest } from 'src/app/models/create-feedback-request';
import { AuthService } from 'src/app/services/auth.service';
import { FeedbackService } from 'src/app/services/feedback.service';

@Component({
  selector: 'app-clientpostfeedback',
  templateUrl: './clientpostfeedback.component.html',
  styleUrls: ['./clientpostfeedback.component.css']
})
export class ClientpostfeedbackComponent implements OnInit {

  @Input() ticketId!: number;
  @Input() agentId?: number;


  feedbackForm:NgForm

  submitted = false;
  success = false;
  error = '';

  feedbackText: string = '';
  category: string = '';
  rating: string = '';

  categories = ['Service', 'Product', 'Support'];
  ratings = [1, 2, 3, 4, 5];


  

  constructor(private service :FeedbackService,
    private authService:AuthService, 
    private router:Router,
    private route:ActivatedRoute){}

    
    ngOnInit(): void {
      this.route.paramMap.subscribe(params => {
        const id = params.get('id');        // 'ticketId' must match route path
        this.ticketId = id ? Number(id) : 0;
    
        if (!this.ticketId || this.ticketId === 0) {
          this.error = 'Invalid ticket ID';
          this.router.navigate(['']);  // redirect if invalid
        } else {
          console.log('Feedback for Ticket ID:', this.ticketId);
        }
      });
    }
  

    onSubmit(feedbackForm) {
      if (feedbackForm.invalid || !this.ticketId) return;
  
      const userId = this.authService.getAuthenticatedUserId();
      if (!userId) {
        this.error = 'You must be logged in';
        return;
      }
  
      const payload: CreateFeedbackRequest = {
        ...feedbackForm.value,
        ticketId: this.ticketId,
        agentId: this.agentId || undefined
      };
  
      this.submitted = true;
      this.service.submitFeedback(payload, userId).subscribe({
        next: () => {
          this.success = true;
          console.log("check")
          this.error = '';
          setTimeout(() => this.router.navigate(['/clientNav']), 2000);
        },
        error: (err) => {
          this.error = err.error?.message || 'Failed to submit feedback';
          this.submitted = false;
        }
      });
    }
  }

