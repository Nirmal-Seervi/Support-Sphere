import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Ticket } from '../models/ticket.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  apiUrl="https://8080-fadbaefcebfcaffaebfdceacdebbafcfdecbeccfa.premiumproject.examly.io"

  
  constructor(private http:HttpClient) { }
  
  getAllTickets():Observable<Ticket[]>{
    return this.http.get<Ticket[]>(this.apiUrl+"/api/ticket")
  }
  getTicketById(ticketId:number):Observable<Ticket>{
    return this.http.get<Ticket>(this.apiUrl+"/api/ticket"+"/"+ticketId)
  }
  addTicket(ticket:Ticket,userId:number):Observable<Ticket>{
    console.log(ticket)
    return this.http.post<Ticket>(this.apiUrl+"/api/ticket/user/"+userId,ticket)

  }
  updateTicket(ticketId:number,ticket:Ticket):Observable<Ticket>{
    return this.http.put<Ticket>(this.apiUrl+"/api/ticket"+"/"+ticketId,ticket)
  }
  deleteTicket(ticketId:number):Observable<void>{
    return this.http.delete<void>(this.apiUrl+"/api/ticket"+"/"+ticketId)
  }
  getTicketsByAgentId(agentId:number):Observable<Ticket[]>{
    return this.http.get<Ticket[]>(this.apiUrl+"/api/ticket"+"/"+agentId)
  }
  getTicketsByUserId(userId:number):Observable<Ticket[]>{
    return this.http.get<Ticket[]>(this.apiUrl+"/api/ticket"+"/"+userId)
  }
  assignAgent(ticketId:number,agentId:number):Observable<any>{
    return this.http.put<any>(this.apiUrl+"/api/ticket/assignAgent/"+ticketId+"/"+agentId,{})
  }
}
