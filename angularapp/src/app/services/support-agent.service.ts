import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SupportAgent } from '../models/support-agent.model';
import { Feedback } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class SupportAgentService {


  apiUrl="https://8080-cdaecdfcccaffaebfdceacdebbafcfdecbeccfa.premiumproject.examly.io"

  constructor(private httpClient:HttpClient) { }

  getAllAgents():Observable<SupportAgent[]>{
    return this.httpClient.get<SupportAgent[]>(this.apiUrl+"/api/supportAgent");
  }

  getAgentById(agentId:number):Observable<SupportAgent>{
    return this.httpClient.get<SupportAgent>(this.apiUrl+"/api/supportAgent/"+agentId);
  }

  getAllAvailableAgents():Observable<SupportAgent[]>{
    console.log("jii")
    return this.httpClient.get<SupportAgent[]>(this.apiUrl+"/api/availableSupportAgent");
  }
  


  addAgent(agent:SupportAgent):Observable<SupportAgent>{
    console.log(agent)
    return this.httpClient.post<SupportAgent>(this.apiUrl+"/api/supportAgent",agent);
  }


  updateAgent(agentId:number,agent:SupportAgent):Observable<SupportAgent>{
    console.log(agent);
    console.log(agentId)
    return this.httpClient.put<SupportAgent>(this.apiUrl+"/api/supportAgent/"+agentId,agent);
  }


  deleteAgent(agentId:number):Observable<void>{
    console.log(agentId)
    return this.httpClient.delete<void>(this.apiUrl+"/api/supportAgent/"+agentId);
  }


  


}
