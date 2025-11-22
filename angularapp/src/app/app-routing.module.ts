import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePageComponent } from './components/home-page/home-page.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { SupportAgentManagementComponent } from './components/support-agent-management/support-agent-management.component';
import { SupportedAgentsComponent } from './components/supported-agents/supported-agents.component';
import { ManagernavComponent } from './components/managernav/managernav.component';
import { CliennavComponent } from './components/cliennav/cliennav.component';
import { ManagerViewAgentsComponent } from './components/manager-view-agents/manager-view-agents.component';
import { ClientViewTicketsComponent } from './components/client-view-tickets/client-view-tickets.component';
import { ManagerDashboardComponent } from './components/manager-dashboard/manager-dashboard.component';
import { ManagerViewTicketsComponent } from './components/manager-view-tickets/manager-view-tickets.component';
import { ManagerviewfeedbackComponent } from './components/managerviewfeedback/managerviewfeedback.component';
import { TicketManagementComponent } from './components/ticket-management/ticket-management.component';
import { ClientpostfeedbackComponent } from './components/clientpostfeedback/clientpostfeedback.component';
import { ClientviewfeedbackComponent } from './components/clientviewfeedback/clientviewfeedback.component';
import { TicketDetailsComponent } from './components/ticket-details/ticket-details.component';

const routes: Routes = [
  {path:'',component:HomePageComponent},
  {path:'login',component:LoginComponent},
  {path:'register',component:SignupComponent},

  {path:'managerNav',component:ManagernavComponent},
  {path:'manager/viewSupportAgent',component:ManagerViewAgentsComponent},
  {path:'manager/dashboard',component:ManagerDashboardComponent},
  {path:'manager/addSupportAgent',component:SupportAgentManagementComponent},
  {path:'manager/viewTickets', component:ManagerViewTicketsComponent},
  {path:'manager/viewFeedbacks',component:ManagerviewfeedbackComponent},

  {path:'clientNav',component:CliennavComponent},
  {path:'client/ticketsview',component:ClientViewTicketsComponent},
  {path:'client/addTicket',component:TicketManagementComponent},
  {path:'client/feedbacks',component:ClientviewfeedbackComponent},

  {path:'support-agent',component:SupportAgentManagementComponent},
  {path: 'support-agent/:id', component: SupportAgentManagementComponent},
  
  {path: 'tickets/:id/feedback',component: ClientpostfeedbackComponent},
  {path:'client/addTicket',component:TicketManagementComponent},
  // {path:'client/feedbacks',component:ClientviewfeedbackComponent},
  {path:'view-client-tickets/:id',component:TicketDetailsComponent}
  
  


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
