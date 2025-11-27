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
    this.resetPagination()
    this.filteredTicket=this.tickets.filter(t=>t.title.toLowerCase().includes(this.search)||t.issueCategory.toLowerCase().includes(this.search))
  }
  getTicketsByPriority(){
    this.resetPagination()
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
    
    // Pagination properties
    currentPage: number = 0;
    pageSize: number = 5;
    
    // Computed properties
    get totalPages(): number {
      return Math.ceil(this.filteredTicket.length / this.pageSize);
    }
  
    get paginatedTickets(): any[] {
      const startIndex = this.currentPage * this.pageSize;
      const endIndex = Math.min(startIndex + this.pageSize, this.filteredTicket.length);
      return this.filteredTicket.slice(startIndex, endIndex);
    }
  
    // Pagination methods
    previousPage(): void {
      if (this.currentPage > 0) {
        this.currentPage--;
      }
    }
  
    nextPage(): void {
      if (this.currentPage < this.totalPages - 1) {
        this.currentPage++;
      }
    }
  
    goToPage(pageNumber: number): void {
      if (pageNumber >= 0 && pageNumber < this.totalPages) {
        this.currentPage = pageNumber;
      }
    }
  
    getVisiblePageNumbers(): number[] {
      const totalVisiblePages = 5;
      const halfVisiblePages = Math.floor(totalVisiblePages / 2);
      
      let startPage = Math.max(1, this.currentPage + 1 - halfVisiblePages);
      let endPage = Math.min(this.totalPages, startPage + totalVisiblePages - 1);
  
      if (endPage - startPage + 1 < totalVisiblePages) {
        startPage = Math.max(1, endPage - totalVisiblePages + 1);
      }
  
      const pageNumbers: number[] = [];
      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }
      return pageNumbers;
    }
  
    getShowingStart(): number {
      return this.filteredTicket.length === 0 ? 0 : (this.currentPage * this.pageSize) + 1;
    }
  
    getShowingEnd(): number {
      const endIndex = Math.min((this.currentPage + 1) * this.pageSize, this.filteredTicket.length);
      return Math.max(this.getShowingStart(), endIndex);
    }
  
    // Call this method whenever filteredTicket changes (in searchByTitleOrIssue(), getTicketsByPriority(), etc.)
    resetPagination(): void {
      this.currentPage = 0;
    }
  }

