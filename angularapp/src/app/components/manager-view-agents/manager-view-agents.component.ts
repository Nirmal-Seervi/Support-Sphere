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
  filteredAgents:SupportAgent[]=[]
  agents:SupportAgent[]=[]
  search:string
  selectedStatus:string="All"
  Status=['Available','Unavailable','All']
  constructor(private service:SupportAgentService,private router:Router){}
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
  editAgent(agent:SupportAgent){
    this.router.navigateByUrl("/manager/addSupportAgent/"+agent.agentId)

  }
}
