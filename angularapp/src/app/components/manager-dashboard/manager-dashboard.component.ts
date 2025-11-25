import { Component, OnInit } from '@angular/core';
import { Feedback } from 'src/app/models/feedback.model';
import { SupportAgent } from 'src/app/models/support-agent.model';
import { Ticket } from 'src/app/models/ticket.model';
import { FeedbackService } from 'src/app/services/feedback.service';
import { SupportAgentService } from 'src/app/services/support-agent.service';
import { TicketService } from 'src/app/services/ticket.service';
import { Chart, registerables } from 'chart.js';
import { concat } from 'rxjs';
// Chart.register(DoughnutController,ArcElement,Tooltip,Legend);
Chart.register(...registerables);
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
  
  constructor(private service:TicketService,private feedbackService:FeedbackService,private supportService:SupportAgentService){}
  ngOnInit(): void {
    this.service.getAllTickets().subscribe(data=>{
      this.tickets=data
      console.log(data)
      this.tickets.forEach(t => {
        if(t.status==='Open'){
        this.satisfiedCount++}
        if(t.status==='Resolved')
        this.unsatisfiedCount++})
    })
    this.feedbackService.getAllFeedbacks().subscribe(data=>this.feedbacks=data)
    this.supportService.getAllAgents().subscribe(data=>this.supportAgents=data)
  }
  

  }

