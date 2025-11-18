import { Component, OnInit } from '@angular/core';
import { Ticket } from 'src/app/models/ticket.model';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-client-view-tickets',
  templateUrl: './client-view-tickets.component.html',
  styleUrls: ['./client-view-tickets.component.css']
})
export class ClientViewTicketsComponent implements OnInit{

  tickets:Ticket[]=[];
  filteredTickets:Ticket[]=[]
  searchText:string='';
  selectedPriority:string ='All Priorities';
  priorities=['All Priorities','High','Medium','Low'];


  constructor(private service:TicketService){

  }
  ngOnInit(): void {
    this.service.getAllTickets().subscribe(data=>{
      this.tickets=data
      this.filteredTickets=data});  }



      getfilteredTickets(){
        this.filteredTickets=this.tickets.filter(p=>p.issueCategory.toLowerCase().includes(this.searchText.toLowerCase())||p.title.toLowerCase().includes(this.searchText.toLowerCase()))      
      }

      getTicketsByPriority(){
        if(this.selectedPriority==='All Priorities'){
          this.filteredTickets=[...this.tickets];
        }
        else{
          this.filteredTickets=this.tickets.filter(t=>t.priority==this.selectedPriority)
        }
        
      }

}
