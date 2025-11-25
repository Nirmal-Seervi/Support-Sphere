import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SupportAgent } from 'src/app/models/support-agent.model';
import { Ticket } from 'src/app/models/ticket.model';
import { SupportAgentService } from 'src/app/services/support-agent.service';
import { TicketService } from 'src/app/services/ticket.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-ticket-details',
  templateUrl: './ticket-details.component.html',
  styleUrls: ['./ticket-details.component.css']
})
export class TicketDetailsComponent implements OnInit {

  ticket: Ticket = {
    title: '',
    description: '',
    priority: '',
    status: '',
    createdDate: undefined,
    resolutionDate: undefined,
    issueCategory: '',
    userId: 0,
    agentId: 0,
    satisfied: false,
    resolutionSummary: '',
    ticketId: 0
  };

  agent: SupportAgent = {
    name: '', email: '', phone: '', expertise: '', experience: '',
    status: '', addedDate: undefined, profile: '', shiftTiming: '', remarks: ''
  };

  id!: number;

  // Modal state
  showResolveModal = false;
  tempSatisfied: boolean | null = null;
  resolutionSummary: string = '';

  constructor(
    private ticketService: TicketService,
    private agentService: SupportAgentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = +this.route.snapshot.paramMap.get('id')!;
    this.loadTicket();
  }

  loadTicket(): void {
    this.ticketService.getTicketById(this.id).subscribe({
      next: (data) => {
        this.ticket = data;

        if (this.ticket.agentId) {
          this.agentService.getAgentById(this.ticket.agentId).subscribe({
            next: (agentData) => {
              this.agent = agentData;
            },
            error: () => {
              console.log('Agent not found or not assigned yet');
              this.agent = { name: 'Not Assigned', email: '', phone: '', expertise: '' } as any;
            }
          });
        }
      },
      error: () => {
        alert('Failed to load ticket. Please try again.');
        this.back();
      }
    });
  }

  back(): void {
    this.router.navigate(['/clientNav']);
  }

  addFeedback(ticketId: number) {
    this.router.navigateByUrl("tickets/" + ticketId + "/feedback");
  }

  // === Resolve Modal Functions ===
  openResolveModal() {
    this.showResolveModal = true;
    this.tempSatisfied = null;
    this.resolutionSummary = '';
  }

  closeResolveModal() {
    this.showResolveModal = false;
    this.tempSatisfied = null;
    this.resolutionSummary = '';
  }

  resolveTicket() {
    if (this.tempSatisfied === null || !this.resolutionSummary?.trim()) {
      alert('Please select satisfaction level and provide a resolution summary.');
      return;
    }

    const updatedTicket: Ticket = {
      ...this.ticket,
      status: 'Resolved',
      resolutionDate: new Date(),
      satisfied: this.tempSatisfied,
      resolutionSummary: this.resolutionSummary.trim()
    };

    this.ticketService.updateTicket(this.ticket.ticketId, updatedTicket).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Resolved',
          text: 'Ticket resolved successfully!',
          timer: 1500,
          timerProgressBar: true,
          showConfirmButton: false
        });        this.ticket = updatedTicket; // Update local ticket
        this.closeResolveModal();
      },
      error: (err) => {
        console.error('Error resolving ticket:', err);
        alert('Failed to resolve ticket. Please try again.');
      }
    });
  }
}