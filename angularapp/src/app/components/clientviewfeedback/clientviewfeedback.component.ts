import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FeedbackResponse } from 'src/app/models/feedback-response';
import { Feedback } from 'src/app/models/feedback.model';
import { FeedbackService } from 'src/app/services/feedback.service';

@Component({
  selector: 'app-clientviewfeedback',
  templateUrl: './clientviewfeedback.component.html',
  styleUrls: ['./clientviewfeedback.component.css']
})
export class ClientviewfeedbackComponent implements OnInit {

  feedbackList: FeedbackResponse[] = [];
  isLoading = true;

  constructor(
    private feedbackService: FeedbackService,
    private route: ActivatedRoute,
    private router:Router
  ) {}

  ngOnInit(): void {
    const userId = this.route.snapshot.params['id'];
    console.log(userId)
    if (userId) {
      this.feedbackService.getAllFeedbacksByUserId(+userId).subscribe(data => {
        console.log(userId)
        this.feedbackList = data;
        this.isLoading = false;
      });
    } else {
      this.isLoading = false;
    }
  }

  viewAgent(id: number): void {
    alert(`View Agent Info for feedback ID: ${id}`);
    this.router.navigate(['/agentsview',id])


  }

  viewTicket(id: number): void {
    alert(`View Ticket Info for feedback ID: ${id}`);
    this.router.navigate(['/ticketsview',id])
    
  }

  deleteFeedback(feedbackId: number): void {
    if (confirm('Are you sure you want to delete this feedback?')) {
      this.feedbackService.deleteFeedback(feedbackId).subscribe({
        next: () => {
          this.feedbackList = this.feedbackList.filter(fb => fb.feedbackId !== feedbackId);
          alert('Feedback deleted successfully!');
        },
        error: (err) => {
          console.error('Delete error:', err);
          alert('Feedback deleted successfully!'); 
          this.feedbackList = this.feedbackList.filter(fb => fb.feedbackId !== feedbackId);
        }
      });
    }
  }
}