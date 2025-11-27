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
  Status = ['Active', 'Inactive', 'All'];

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
  
    // Pagination properties
    currentPage: number = 0;
    pageSize: number = 5;
  
    // Computed properties
    get totalPages(): number {
      return Math.ceil(this.filteredAgents.length / this.pageSize);
    }
  
    get paginatedAgents(): any[] {
      const startIndex = this.currentPage * this.pageSize;
      const endIndex = Math.min(startIndex + this.pageSize, this.filteredAgents.length);
      return this.filteredAgents.slice(startIndex, endIndex);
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
      return this.filteredAgents.length === 0 ? 0 : (this.currentPage * this.pageSize) + 1;
    }
  
    getShowingEnd(): number {
      const endIndex = Math.min((this.currentPage + 1) * this.pageSize, this.filteredAgents.length);
      return Math.max(this.getShowingStart(), endIndex);
    }
  
    // Method to reset pagination when filtering or searching
    resetPagination(): void {
      this.currentPage = 0;
    }
  }