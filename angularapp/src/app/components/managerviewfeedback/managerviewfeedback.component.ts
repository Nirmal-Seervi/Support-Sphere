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
  feedBacks:FeedbackResponse[]=[]
  filteredFeedBacks:FeedbackResponse[]=[]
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
  // getUserName(id:number){
  //   let Uid=this.route.snapshot.params['id']
  //   if(Uid){
  //     this.
  //   }
  // }


  filterByCategory(){
    if(this.selectedFilter==='All')
    this.filteredFeedBacks=this.feedBacks
    else{
      this.filteredFeedBacks=this.feedBacks.filter(p=>p.category===this.selectedFilter)
  }

  }

}
