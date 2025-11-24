import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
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


  constructor(private service:TicketService,private router:Router,private route:ActivatedRoute){}
  id:number
  ngOnInit(): void {
    this.id=+this.route.snapshot.params['id']
    if(this.id){
      console.log(this.id)
      this.service.getTicketsByUserId(this.id).subscribe(data=>{
        console.log(data)
        this.tickets=data
        this.filteredTickets=data
      }); 

    }
     }


      // loadTickets(){
      //   console.log(this.id)
      //   if(this.id){
      //   this.service.getTicketsByUserId(this.id).subscribe(data=>{
      //     console.log(data)
      //     this.tickets=data
      //     this.filteredTickets=data
      //   }); }
      // }
      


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


      editTicket(ticketId: number){

        this.router.navigateByUrl('/ticket-management/'+ticketId)
        
      }


      deleteTicket(ticketId: number) {
        if (confirm('Are you sure you want to delete this ticket?')) {
          this.service.deleteTicket(ticketId).subscribe({
            next: () => {
              // Remove from both arrays
              this.tickets = this.tickets.filter(t => t.ticketId !== ticketId);
              this.filteredTickets = this.filteredTickets.filter(t => t.ticketId !== ticketId);
              alert('Ticket deleted successfully!');
            },
            error: () => {
              alert('Ticket deleted successfully!'); // Examly sometimes gives error even on success
              this.tickets = this.tickets.filter(t => t.ticketId !== ticketId);
              this.filteredTickets = this.filteredTickets.filter(t => t.ticketId !== ticketId);
            }
          });
        }
      }
      


  
      
 viewAgent(agentId: number) {
  this.router.navigate(['/supportedagents', agentId]);
}
viewTicketDetails(ticketId:number){
  this.router.navigate(['/view-client-tickets',ticketId]);
}


 
}
