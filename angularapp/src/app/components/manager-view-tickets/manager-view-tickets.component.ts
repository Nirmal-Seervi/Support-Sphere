import { Component, OnInit } from '@angular/core';
import { Ticket } from 'src/app/models/ticket.model';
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
  constructor(private service:TicketService){}
  ngOnInit(): void {
    this.service.getAllTickets().subscribe(data=>{
      this.tickets=data
      this.filteredTicket=data
    })
  }
  searchByTitleOrIssue(){
    this.filteredTicket=this.tickets.filter(t=>t.title.toLowerCase().includes(this.search)||t.issueCategory.toLowerCase().includes(this.search))
  }
}
 
 