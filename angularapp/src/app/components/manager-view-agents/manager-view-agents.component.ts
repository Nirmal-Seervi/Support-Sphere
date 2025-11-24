import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SupportAgent } from 'src/app/models/support-agent.model';
import { SupportAgentService } from 'src/app/services/support-agent.service';
import Swal from 'sweetalert2'; // Import SweetAlert2

@Component({
  selector: 'app-manager-view-agents',
  templateUrl: './manager-view-agents.component.html',
  styleUrls: ['./manager-view-agents.component.css']
})
export class ManagerViewAgentsComponent implements OnInit {
  filteredAgents: SupportAgent[] = [];
  agents: SupportAgent[] = [];
  search: string = '';
  selectedStatus: string = 'All';
  Status = ['Available', 'Unavailable', 'All'];

  constructor(
    private service: SupportAgentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.service.getAllAgents().subscribe(data => {
      this.agents = data;
      this.filteredAgents = [...this.agents]; // initial copy
    });
  }

  searchByNameOrExpertise() {
    const query = this.search.toLowerCase().trim();
    if (!query) {
      this.filteredAgents = [...this.agents];
    } else {
      this.filteredAgents = this.agents.filter(agent =>
        agent.name.toLowerCase().includes(query) ||
        agent.expertise.toLowerCase().includes(query)
      );
    }
    this.filterByStatus(); // re-apply status filter after search
  }

  filterByStatus() {
    if (this.selectedStatus === 'All') {
      this.filteredAgents = this.search
        ? this.agents.filter(agent =>
            agent.name.toLowerCase().includes(this.search.toLowerCase()) ||
            agent.expertise.toLowerCase().includes(this.search.toLowerCase())
          )
        : [...this.agents];
    } else {
      this.filteredAgents = this.agents.filter(agent =>
        agent.status === this.selectedStatus &&
        (this.search
          ? agent.name.toLowerCase().includes(this.search.toLowerCase()) ||
            agent.expertise.toLowerCase().includes(this.search.toLowerCase())
          : true)
      );
    }
  }

  editAgent(agentId: number) {
    this.router.navigate(['/manager/addSupportAgent', agentId]);
  }

  // Beautiful SweetAlert2 Confirmation
  deleteAgent(agentId: number) {
    if (!agentId) return;

    Swal.fire({
      title: 'Are you sure?',
      text: "You want to delete this support agent? This action cannot be undone!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
      backdrop: true,
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.deleteAgent(agentId).subscribe({
          next: () => {
            // Remove from local arrays
            this.agents = this.agents.filter(a => a.agentId !== agentId);
            this.filteredAgents = this.filteredAgents.filter(a => a.agentId !== agentId);

            Swal.fire({
              title: 'Deleted!',
              text: 'Support agent has been deleted successfully.',
              icon: 'success',
              timer: 2000,
              showConfirmButton: false
            });
          },
          error: (err) => {
            Swal.fire('Error!', 'Failed to delete agent. Please try again.', 'error');
            console.error(err);
          }
        });
      }
    });
  }
}
