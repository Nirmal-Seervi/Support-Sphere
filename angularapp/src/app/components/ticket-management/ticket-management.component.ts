import { Component} from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ticket } from 'src/app/models/ticket.model';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-ticket-management',
  templateUrl: './ticket-management.component.html',
  styleUrls: ['./ticket-management.component.css']
})
export class TicketManagementComponent {

  constructor(private ticketService:TicketService){

  }

  ticket:Ticket = {
    title: '',
    description: '',
    priority: '',
    status: '',
    createdDate: undefined,
    issueCategory: '',
    userId: 0,
    agentId: 0
  }

  priorityList:string[] =["High","Medium","Low"]
  issueCategoryList:string[] = ["Hardware","Software","Network","Account"]

  addTicket(form:NgForm)
  {
    if(form.valid)
    {
      this.ticketService.addTicket(this.ticket).subscribe(data=>{
        console.log(data);
        this.ticket=data;
      })
    }
  }

  formRest(form:NgForm)
  {
    form.reset();
  }




}
