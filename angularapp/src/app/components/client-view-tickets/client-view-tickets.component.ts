import { Component, OnInit} from '@angular/core';
import { Ticket } from 'src/app/models/ticket.model';
import { TicketService } from 'src/app/services/ticket.service';


@Component({
  selector: 'app-client-view-tickets',
  templateUrl: './client-view-tickets.component.html',
  styleUrls: ['./client-view-tickets.component.css']
})
export class ClientViewTicketsComponent implements OnInit{
  
  constructor(private ticketService:TicketService)
  {

  }

  tickets:Ticket[] = [];

  ngOnInit(): void {
    this.loadTickets();
    
  }

  loadTickets()
  {
    this.ticketService.getAllTickets().subscribe(data=>{
      this.tickets=data
    })
  }

 
}
