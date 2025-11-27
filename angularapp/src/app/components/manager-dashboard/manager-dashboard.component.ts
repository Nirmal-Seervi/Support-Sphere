import { Component, OnInit } from '@angular/core';
import { Feedback } from 'src/app/models/feedback.model';
import { SupportAgent } from 'src/app/models/support-agent.model';
import { Ticket } from 'src/app/models/ticket.model';
import { FeedbackService } from 'src/app/services/feedback.service';
import { SupportAgentService } from 'src/app/services/support-agent.service';
import { TicketService } from 'src/app/services/ticket.service';
@Component({
  selector: 'app-manager-dashboard',
  templateUrl: './manager-dashboard.component.html',
  styleUrls: ['./manager-dashboard.component.css']
})
export class ManagerDashboardComponent implements OnInit {

  
  tickets:Ticket[]=[]
  feedbacks:Feedback[]=[]
  supportAgents:SupportAgent[]=[]
  satisfiedCount:number=0
  unsatisfiedCount:number=0

  happyClient:number=0
  sadClient:number=0

  activeCount:number=0
  inactiveCount:number=0

  newTicket:number=0;
  OpenCount:number=0
  resolvedCount:number=0

  
  
  constructor(private service:TicketService,private feedbackService:FeedbackService,private supportService:SupportAgentService){}
  ngOnInit(): void {
    this.service.getAllTickets().subscribe(data=>{
      this.tickets=data
      console.log(data)
      this.tickets.forEach(t => {
        if(t.status==='Open'){
        this.OpenCount++}
        if(t.status==='Resolved')
        this.unsatisfiedCount++
        if(t.status==='New')
        this.newTicket++

        if(t.status==='Resolved'){
          if(t.satisfied){
            this.happyClient++;
          }
          else{
            this.sadClient++;
          }
        }
      })
      
    })
    this.feedbackService.getAllFeedbacks().subscribe(data=>{
      this.feedbacks=data

    })
    this.supportService.getAllAgents().subscribe(data=>{
      this.supportAgents=data
      this.supportAgents.forEach(a=>{
        if(a.status==="Active"){
          this.activeCount++
        }
        if(a.status==="Inactive"){
          this.inactiveCount++
        }
      })
    })
  }

  }

