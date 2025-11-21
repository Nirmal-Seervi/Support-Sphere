import { Component, OnInit } from '@angular/core';
import { Ticket } from 'src/app/models/ticket.model';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-manager-dashboard',
  templateUrl: './manager-dashboard.component.html',
  styleUrls: ['./manager-dashboard.component.css']
})
export class ManagerDashboardComponent implements OnInit {
  
  tickets:Ticket[]=[]
  constructor(private service:TicketService){}
  ngOnInit(): void {
    this.service.getAllTickets().subscribe(data=>{
      this.tickets=data
    })
  }
  
  

}
