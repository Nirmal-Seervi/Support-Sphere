import { Component, OnInit } from '@angular/core';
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
  constructor(private service:SupportAgentService){}
  ngOnInit(): void {
    this.service.getAllAgents().subscribe(data=>{
      this.filteredAgents=data
      this.agents=data
    })
  }

  searchByNameOrExpertise(){
    this.filteredAgents=this.agents.filter(p=>p.name.toLowerCase().includes(this.search.toLowerCase())||p.expertise.toLowerCase().includes(this.search.toLowerCase()))
  }
}
