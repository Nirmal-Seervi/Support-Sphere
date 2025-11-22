import { Component, OnInit } from '@angular/core';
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
    resolutionSummary: ''
  };

  agent: SupportAgent = {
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
  };

  id!: number;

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

        // Load agent details if agentId exists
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
    this.router.navigate(['/client-view-tickets']);
  }
  addFeedback(ticketId:number){
    this.router.navigateByUrl("tickets/"+ticketId+"/feedback");
  }
}