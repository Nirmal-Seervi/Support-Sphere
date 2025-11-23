import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SupportAgent } from 'src/app/models/support-agent.model';
import { SupportAgentService } from 'src/app/services/support-agent.service';

@Component({
  selector: 'app-manager-view-agents',
  templateUrl: './manager-view-agents.component.html',
  styleUrls: ['./manager-view-agents.component.css']
})
export class ManagerViewAgentsComponent implements OnInit {
  // id: number;
  
  filteredAgents:SupportAgent[]=[]
  agents:SupportAgent[]=[]
  search:string
  selectedStatus:string="All"
  Status=['Active','Inactive','All']
  constructor(private service:SupportAgentService, private route: Router){}
  ngOnInit(): void {
    this.service.getAllAgents().subscribe(data=>{
      this.filteredAgents=data
      this.agents=data
    })
    
  }

  searchByNameOrExpertise(){
    this.filteredAgents=this.agents.filter(p=>p.name.toLowerCase().includes(this.search.toLowerCase())||p.expertise.toLowerCase().includes(this.search.toLowerCase()))
  }
  filterByStatus(){
    if(this.selectedStatus==="All")
    this.filteredAgents=[...this.agents]
    else{
      this.filteredAgents=this.agents.filter(a=>a.status===this.selectedStatus)
    }

    
  }

  deleteSupportAgents(id: number) {
    if (!id) return;
    if (confirm('Are you sure you want to delete this agent?')) {
      this.service.deleteAgent(id).subscribe(() => {
        this.route.navigateByUrl('viewSupportAgent');
      });
    }
  }

  toggleFunction(a:SupportAgent){
    if(a.status === "Active"){
      a.status = 'Inactive';
    }
    else if(a.status ==="Inactive")
    {
      a.status = 'Active'
    }
  }

  // In your component.ts file

selectedAgentForView: SupportAgent | null = null;

openViewModal(agent: SupportAgent) {
  this.selectedAgentForView = agent;
}

closeViewModal() {
  this.selectedAgentForView = null;
}
}
