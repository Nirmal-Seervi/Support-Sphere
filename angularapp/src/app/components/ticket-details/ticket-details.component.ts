import { Component, OnInit} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SupportAgent } from 'src/app/models/support-agent.model';
import { Ticket } from 'src/app/models/ticket.model';
import { SupportAgentService } from 'src/app/services/support-agent.service';
import { TicketService } from 'src/app/services/ticket.service';


@Component({
  selector: 'app-ticket-details',
  templateUrl: './ticket-details.component.html',
  styleUrls: ['./ticket-details.component.css']
})
export class TicketDetailsComponent implements OnInit{


  constructor(private ticketService : TicketService,private agentService : SupportAgentService,private route : ActivatedRoute,private router : Router)
  {

  }

  ticket : Ticket = {
    title: '',
    description: '',
    priority: '',
    status: '',
    createdDate: undefined,
    issueCategory: '',
    userId: 0,
    agentId: 0
  }

  agent : SupportAgent = {
    name: '',
    email: '',
    phone: '',
    expertise: '',
    experience: '',
    status: '',
    addedDate: undefined,
    profile: '',
    shiftTiming: '',
    remarks: ''
  }
  
  id!:number;
  agentId!:number

  ngOnInit(): void {
    //this.ticketService.getTicketById(this.id).subscribe(data=>this.ticket=data)
    if(this.route.snapshot.params['id'] != null)
    {
      this.id = +this.route.snapshot.params['id']
      this.ticketService.getTicketById(this.id).subscribe(data=>{this.ticket=data
      console.log(data)})
      this.agentId=this.ticket.agentId;
      this.agentService.getAgentById(this.agentId).subscribe(data=>{this.agent=data
      console.log(data)})
    }
    
  }

  back()
  {
    this.router.navigate(['/'])
  }

  resolved() 
  {
    throw new Error('Method not implemented.');
  }
    
  summary()
  {
    throw new Error('Method not implemented.');
  }






}
