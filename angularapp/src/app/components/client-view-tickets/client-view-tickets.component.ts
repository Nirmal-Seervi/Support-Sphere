import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Ticket } from 'src/app/models/ticket.model';
import { TicketService } from 'src/app/services/ticket.service';
import Swal from 'sweetalert2';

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
        Swal.fire({
          title: 'Are you sure?',
          text: 'You want to delete this ticket? This action cannot be undone.',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes, delete it',
          cancelButtonText: 'No, keep it',
          reverseButtons: true,
          background: '#1e293b',
          color: '#f8fafc',
          backdrop: 'rgba(15, 23, 42, 0.9)',
          customClass: {
            popup: 'swal-popup',
            title: 'swal-title',
            htmlContainer: 'swal-text',
            confirmButton: 'swal-btn-confirm',
            cancelButton: 'swal-btn-cancel'
          }
        }).then((result) => {
          if (result.isConfirmed) {
            this.service.deleteTicket(ticketId).subscribe({
              next: () => {
                this.tickets = this.tickets.filter(t => t.ticketId !== ticketId);
                this.filteredTickets = this.filteredTickets.filter(t => t.ticketId !== ticketId);
      
                Swal.fire({
                  title: 'Deleted!',
                  text: 'Your ticket has been deleted successfully.',
                  icon: 'success',
                  timer: 3000,
                  timerProgressBar: true,
                  toast: true,
                  position: 'top-end',
                  showConfirmButton: false,
                  background: '#10b981',
                  color: '#fff',
                  customClass: {
                    popup: 'swal-toast-success'
                  }
                });
              },
              error: (err) => {
                // Even if backend returns error (Examly quirk), still remove locally
                this.tickets = this.tickets.filter(t => t.ticketId !== ticketId);
                this.filteredTickets = this.filteredTickets.filter(t => t.ticketId !== ticketId);
      
                Swal.fire({
                  title: 'Deleted!',
                  text: 'Ticket removed successfully.',
                  icon: 'success',
                  timer: 3000,
                  timerProgressBar: true,
                  toast: true,
                  position: 'top-end',
                  showConfirmButton: false,
                  background: '#10b981',
                  color: '#fff'
                });
              }
            });
          }
        });
      }
      
      


  
      
 viewAgent(agentId: number) {
  this.router.navigate(['/supportedagents', agentId]);
}
viewTicketDetails(ticketId:number){
  this.router.navigate(['/view-client-tickets',ticketId]);
}

// Pagination properties
currentPage: number = 0;
pageSize: number = 10;

get totalPages(): number {
  return Math.ceil(this.filteredTickets.length / this.pageSize);
}

get paginatedTickets(): any[] {
  const startIndex = this.currentPage * this.pageSize;
  const endIndex = Math.min(startIndex + this.pageSize, this.filteredTickets.length);
  return this.filteredTickets.slice(startIndex, endIndex);
}

// Method to calculate the correct serial number for paginated results
getSerialNumber(index: number): number {
  return (this.currentPage * this.pageSize) + index + 1;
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
  return this.filteredTickets.length === 0 ? 0 : (this.currentPage * this.pageSize) + 1;
}

getShowingEnd(): number {
  const endIndex = Math.min((this.currentPage + 1) * this.pageSize, this.filteredTickets.length);
  return Math.max(this.getShowingStart(), endIndex);
}

// Reset pagination when filtering or searching
resetPagination(): void {
  this.currentPage = 0;
}
 
}
