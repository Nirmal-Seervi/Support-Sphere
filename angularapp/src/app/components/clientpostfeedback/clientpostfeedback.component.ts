import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-clientpostfeedback',
  templateUrl: './clientpostfeedback.component.html',
  styleUrls: ['./clientpostfeedback.component.css']
})
export class ClientpostfeedbackComponent {

  
  feedbackText: string = '';
  category: string = '';
  rating: string = '';

  categories = ['Service', 'Product', 'Support'];
  ratings = [1, 2, 3, 4, 5];

  onSubmit(form: NgForm): void {
    if (form.valid) {
      alert('Feedback Submitted Successfully!');
      form.resetForm();
    }
  }


}
