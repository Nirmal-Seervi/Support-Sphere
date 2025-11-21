import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SupportAgent } from '../models/support-agent.model';
import { Feedback } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class SupportAgentService {


  // apiUrl="https://8080-fadbaefcebfcaffaebfdceacdebbafcfdecbeccfa.premiumproject.examly.io/"
  apiUrl="https://ide-fadbaefcebfcaffaebfdceacdebbafcfdecbeccfa.premiumproject.examly.io/proxy/8080/supportAgents"

  constructor(private httpClient:HttpClient) { }

  getAllAgents():Observable<SupportAgent[]>{
    return this.httpClient.get<SupportAgent[]>(this.apiUrl);
  }

  getAgentById(agentId:number):Observable<SupportAgent>{
    return this.httpClient.get<SupportAgent>(this.apiUrl+"/"+agentId);
  }


  addAgent(agent:SupportAgent):Observable<SupportAgent>{
    return this.httpClient.post<SupportAgent>(this.apiUrl,agent);
  }


  updateAgent(agentId:number,agent:SupportAgent):Observable<SupportAgent>{
    return this.httpClient.put<SupportAgent>(this.apiUrl+"/"+agentId,agent);
  }


  deleteAgent(agentId:number):Observable<void>{
    return this.httpClient.delete<void>(this.apiUrl+"/"+agentId);
  }


  


}
