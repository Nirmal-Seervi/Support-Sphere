import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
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

  showAssignModal = false;
  selectedTicketId: number | null = null;
  selectedAgentId: number | null = null;


  selectedPriority:string ='All Priorities';
  priorities=['All Priorities','High','Medium','Low'];


  agents : SupportAgent[] = []
  isAssigned = false


  constructor(private service:TicketService, private agentService:SupportAgentService, private router:Router){}
  
  ngOnInit(): void {
    this.getAllTickets();
    this.getAllAvailableAgents();
  }

  getAllTickets(){
    this.service.getAllTickets().subscribe(data=>{
      this.tickets=data
      this.filteredTicket=data
    })
  }
  getAllAvailableAgents(){
    this.agentService.getAllAvailableAgents().subscribe(data=>{
      console.log(data);
      this.agents = data;
    })
  }

  searchByTitleOrIssue(){
    this.filteredTicket=this.tickets.filter(t=>t.title.toLowerCase().includes(this.search)||t.issueCategory.toLowerCase().includes(this.search))
  }
  getTicketsByPriority(){
    if(this.selectedPriority==='All Priorities'){
      this.filteredTicket=[...this.tickets];
    }
    else{
      this.filteredTicket=this.tickets.filter(t=>t.priority==this.selectedPriority)
    }
    
  }



  assignTicket(ticketId: number) {
    this.selectedTicketId = ticketId;
    console.log(ticketId)
    this.showAssignModal = true;
    this.selectedAgentId = null;
  }
  
  assignAgent(agentId: number) {
    const ticket = this.filteredTicket.find(t => t.ticketId === this.selectedTicketId);
    this.selectedAgentId = agentId;
    this.showAssignModal = false;
    console.log(agentId)
    this.service.assignAgent(this.selectedTicketId,agentId).subscribe(data=>{
      console.log(data);
      this.getAllTickets();
      this.isAssigned = true;
    })
  }
  deleteTicket(ticketId:number,ticketStatus:string){
    if(ticketStatus==="Resolved")
    this.service.deleteTicket(ticketId).subscribe((data)=>{
      console.log(data)
      this.ngOnInit()
    })
  }
  
  closeModal() {
    this.showAssignModal = false;
  }
}
