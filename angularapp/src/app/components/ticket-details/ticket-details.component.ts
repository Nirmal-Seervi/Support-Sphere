import { Component, OnInit} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SupportAgent } from 'src/app/models/support-agent.model';
import { Ticket } from 'src/app/models/ticket.model';
import { SupportAgentService } from 'src/app/services/support-agent.service';
import { TicketService } from 'src/app/services/ticket.service';


@Component({
  selector: 'app-ticket-details',
  templateUrl: './ticket-details.component.html',
  styleUrls: ['./ticket-details.component.css']
})
export class TicketDetailsComponent implements OnInit{

    ticket : Ticket = {
    title: '',
    description: '',
    priority: '',
    status: '',
    createdDate: undefined,
    resolutionDate: undefined,
    issueCategory: '',
    userId: 0,
    agentId: 0,
    satisfied:false
  }

  agent : SupportAgent = {
    name: '',
    email: '',
    phone: '',
    expertise: '',
    experience: '',
    status: '',
    addedDate: undefined,
    profile: '',
    shiftTiming: '',
    remarks: ''
  }


  id!: number;
  agentId!: number;

  // Modal and form states
  showSummaryModal = false;
  showViewSummaryModal = false;
  resolutionSummary = '';
  satisfied? : boolean;
  errorMessage = '';
  confirmSubmit = false;

  constructor(
    private ticketService: TicketService,
    private agentService: SupportAgentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (this.route.snapshot.params['id'] != null) {
      this.id = +this.route.snapshot.params['id'];
      this.ticketService.getTicketById(this.id).subscribe(data => {
        this.ticket = data;
        this.agentId = this.ticket.agentId;
        if (this.agentId) {
          this.agentService.getAgentById(this.agentId).subscribe(agentData => {
            this.agent = agentData;
          });
        }
      });
    }
  }

  back() {
    this.router.navigate(['/client-view-tickets']);
    console.log("hi");
  }

  // Open Provide Summary Modal
  openSummaryModal() {
    this.showSummaryModal = true;
    this.errorMessage = '';
    this.confirmSubmit = false;
  }

  closeSummaryModal() {
    this.showSummaryModal = false;
    this.confirmSubmit = false;
    this.resolutionSummary = '';
    this.satisfied = undefined;
    this.errorMessage = '';
  }

  // Open View Summary Modal
  openViewSummaryModal() {
    this.showViewSummaryModal = true;
  }

  closeViewSummaryModal() {
    this.showViewSummaryModal = false;
  }

  // Validate before showing confirmation
  submitSummary() {
    if (!this.resolutionSummary || !this.satisfied === undefined) {
      this.errorMessage = 'Please provide a resolution summary and select satisfaction status.';
      return;
    }
    this.errorMessage = '';
    this.confirmSubmit = true;
  }

  // Confirm submission and update ticket
  confirmSummary() {
    const updatedTicket: Ticket = {
      ...this.ticket,
      status: 'Resolved',
      resolutionDate: new Date(),
      resolutionSummary: this.resolutionSummary,
      satisfied: this.satisfied
    };

    this.ticketService.updateTicket(this.id,updatedTicket).subscribe(() => {
      this.ticket = updatedTicket;
      this.closeSummaryModal();
      alert('Summary submitted successfully!');
      this.back();
    });
  }

  // Mark as resolved without summary
    markAsResolved() {
    if (!this.resolutionSummary) {
      this.errorMessage = 'Please provide resolution details before marking resolve.';
    }
  }

}
