import { Component, OnInit } from '@angular/core';
import { SupportAgent } from 'src/app/models/support-agent.model';
import { SupportAgentService } from 'src/app/services/support-agent.service';

import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-supported-agents',
  templateUrl: './supported-agents.component.html',
  styleUrls: ['./supported-agents.component.css']
})
export class SupportedAgentsComponent implements OnInit {

  supportAgent: SupportAgent[] = [];
  selectedAgent: SupportAgent | null = null;
  selectedAgentTickets: any[] = [];  // Will hold ticket list

  showTicketsModal = false;

  constructor(private service: TicketService, private service1: SupportAgentService) {}

  ngOnInit(): void {
    this.loadAgents();
  }

  loadAgents() {
    this.service1.getAllAgents().subscribe({
      next: (data) => this.supportAgent = data,
      error: (err) => {
        console.error('Error loading agents:', err);
        alert('Failed to load support agents');
      }
    });
  }

  // CORRECT METHOD: Fetch tickets for the selected agent
  openTicketsModal(agent: SupportAgent) {
    this.selectedAgent = agent;
    this.showTicketsModal = true;
    this.selectedAgentTickets = []; // Clear previous

    // Use the correct service method to get tickets by agent
    this.service.getTicketsByAgentId(agent.agentId).subscribe({
      next: (tickets) => {
        console.log("llll")
        this.selectedAgentTickets = tickets || [];
      },
      error: (err) => {
        console.error('Error loading tickets:', err);
        this.selectedAgentTickets = [];
        alert('Failed to load tickets for this agent');
      }
    });
  }

  closeModal() {
    this.showTicketsModal = false;
    this.selectedAgent = null;
    this.selectedAgentTickets = [];
  }

  canWriteReview(agent: SupportAgent): boolean {
    return this.selectedAgentTickets.some(ticket =>
      ticket.agentId === agent.agentId &&
      (ticket.status === 'Resolved' || ticket.status === 'Closed')
    );
  }

  writeReview(item: any) {
    const name = item.title ? `Ticket: ${item.title}` : item.name;
    alert(`Opening review form for ${name}`);
    // Add navigation or review modal here
  }
}