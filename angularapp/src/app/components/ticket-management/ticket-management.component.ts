import { Component, OnInit} from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Ticket } from 'src/app/models/ticket.model';
import { AuthService } from 'src/app/services/auth.service';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-ticket-management',
  templateUrl: './ticket-management.component.html',
  styleUrls: ['./ticket-management.component.css']
})
export class TicketManagementComponent implements OnInit{

  constructor(private ticketService:TicketService,private route : ActivatedRoute,private router:Router, private authService :AuthService){

  }

  id!:number;
  success:boolean = false;
  isEditMode : boolean = false;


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


  ngOnInit(): void {

    if(this.route.snapshot.params['id'] != null)
    {
      this.id = +this.route.snapshot.params['id']
      this.ticketService.getTicketById(this.id).subscribe(data=>this.ticket=data)
      this.isEditMode = true;
    }

  }


  priorityList:string[] =["High","Medium","Low"]
  issueCategoryList:string[] = ["Hardware","Software","Network","Account"]

  addOrEditTicket(form:NgForm)
  {
    if(!form.valid)
    {
      return
    }

    if(this.isEditMode)
    {
      this.success = true;
      this.ticketService.updateTicket(this.id,this.ticket).subscribe(data=>{
        console.log(data)
        this.viewTickets()
      })
    }
    else
    {
      this.success = true;
      this.ticketService.addTicket(this.ticket,this.authService.getAuthenticatedUserId()).subscribe(data=>{
        console.log(data);
        this.ticket=data;
        this.success = false;
        this.viewTickets();
      })
    }
  }

  formRest(form:NgForm)
  {
    form.resetForm();
    this.success=false
  }
  getUserId(){
    return this.authService.getAuthenticatedUserId();
  }

  viewTickets()
  {
    console.log(this.getUserId());
    this.router.navigate(['/client/ticketsview/',this.getUserId()])
  }




}
