import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Ticket } from '../models/ticket.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  // apiUrl="https://8080-fadbaefcebfcaffaebfdceacdebbafcfdecbeccfa.premiumproject.examly.io/"
  apiUrl="https://ide-fcaabbeabcdaffaebfdceacdebbafcfdecbeccfa.premiumproject.examly.io/proxy/8080/tickets"

  apiUrl="https://ide-fadbaefcebfcaffaebfdceacdebbafcfdecbeccfa.premiumproject.examly.io/proxy/8080/tickets"
  
  constructor(private http:HttpClient) { }
  
  getAllTickets():Observable<Ticket[]>{
    return this.http.get<Ticket[]>(this.apiUrl+"tickets")
  }
  getTicketById(ticketId:number):Observable<Ticket>{
    return this.http.get<Ticket>(this.apiUrl+"tickets"+"/"+ticketId)
  }
  addTicket(ticket:Ticket):Observable<Ticket>{
    return this.http.post<Ticket>(this.apiUrl+"tickets",ticket)

  }
  updateTicket(ticketId:number,ticket:Ticket):Observable<Ticket>{
    return this.http.put<Ticket>(this.apiUrl+"tickets"+"/"+ticketId,ticket)
  }
  deleteTicket(ticketId:number):Observable<void>{
    return this.http.delete<void>(this.apiUrl+"tickets"+"/"+ticketId)
  }
  getTicketsByAgentId(agentId:number):Observable<Ticket[]>{
    return this.http.get<Ticket[]>(this.apiUrl+"tickets"+"/"+agentId)
  }
  getTicketsByUserId(userId:number):Observable<Ticket[]>{
    return this.http.get<Ticket[]>(this.apiUrl+"tickets"+"/"+userId)
  }
}
