import { Component, OnInit } from '@angular/core';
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
  constructor(private service:FeedbackService){}
  ngOnInit(): void {
    this.service.getFeedbacks().subscribe(data=>{
      this.filteredFeedBacks=data
      

    })
  }


  filterByCategory(){

  }

}
