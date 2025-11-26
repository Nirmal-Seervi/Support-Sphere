import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FeedbackResponse } from 'src/app/models/feedback-response';
import { Feedback } from 'src/app/models/feedback.model';
import { FeedbackService } from 'src/app/services/feedback.service';

@Component({
  selector: 'app-managerviewfeedback',
  templateUrl: './managerviewfeedback.component.html',
  styleUrls: ['./managerviewfeedback.component.css']
})
export class ManagerviewfeedbackComponent implements OnInit {
  feedBacks:Feedback[]=[]
  filteredFeedBacks:Feedback[]=[]
  selectedFilter:string='All'
  category=['All','Product','Service','Support']

  constructor(private service:FeedbackService,private route:ActivatedRoute){}
  ngOnInit(): void {
    this.service.getAllFeedbacks().subscribe(data=>{
      console.log(data)
      this.filteredFeedBacks=data
      this.feedBacks=data
    })
  }


  filterByCategory(){
    if(this.selectedFilter==='All')
    this.filteredFeedBacks=this.feedBacks
    else{
      this.filteredFeedBacks=this.feedBacks.filter(p=>p.category===this.selectedFilter)
  }

  }



  // In your component class
showModal = false;
modalType: 'user' | 'ticket' | 'agent' = 'user';
selectedData: any = null;
modalTitle = '';

openDetailModal(type: 'user' | 'ticket' | 'agent', data: any) {
  this.modalType = type;
  this.selectedData = data;

  switch (type) {
    case 'user':
      this.modalTitle = `User Details - ${data.username}`;
      break;
    case 'ticket':
      this.modalTitle = `Ticket #${data.ticketId} - ${data.title}`;
      break;
    case 'agent':
      this.modalTitle = `Agent - ${data.name}`;
      break;
  }

  this.showModal = true;
}

closeModal() {
  this.showModal = false;
  this.selectedData = null;
}

}
