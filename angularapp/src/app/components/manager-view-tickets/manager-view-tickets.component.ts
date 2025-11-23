import { Component, OnInit } from '@angular/core';
import { SupportAgent } from 'src/app/models/support-agent.model';
import { Ticket } from 'src/app/models/ticket.model';
import { SupportAgentService } from 'src/app/services/support-agent.service';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-manager-view-tickets',
  templateUrl: './manager-view-tickets.component.html',
  styleUrls: ['./manager-view-tickets.component.css']
})
export class ManagerViewTicketsComponent implements OnInit{
  
  search:string
  tickets:Ticket[]=[]
  filteredTicket:Ticket[]=[]
  agents:SupportAgent[]=[]
  filteredAgent:SupportAgent[]=[]
  newTicket:Ticket={
    title: '',
    description: '',
    priority: '',
    status: '',
    createdDate: undefined,
    issueCategory: '',
    userId: 0,
    agentId: 0
  }
  constructor(private service:TicketService,private agentService:SupportAgentService){}
  ngOnInit(): void {
    this.service.getAllTickets().subscribe(data=>{
      this.tickets=data
      this.filteredTicket=data
    })
    this.agentService.getAllAgents().subscribe(data=>{
      this.agents=data
      this.filteredAgent=data
    })
  }
  searchByTitleOrIssue(){
    this.filteredTicket=this.tickets.filter(t=>t.title.toLowerCase().includes(this.search)||t.issueCategory.toLowerCase().includes(this.search))
  }
  assignAgent(ticketId:number){
    this.filteredAgent=this.agents.filter(a=>a.status==='Active')
    this.service.assignAgent(ticketId,this.filteredAgent[0].agentId).subscribe(data=>{
      console.log(data)
    })

  }
  
}
