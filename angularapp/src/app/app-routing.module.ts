import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientViewTicketsComponent } from './components/client-view-tickets/client-view-tickets.component';
import { TicketManagementComponent } from './components/ticket-management/ticket-management.component';
import { TicketDetailsComponent } from './components/ticket-details/ticket-details.component';

// const routes: Routes = [

//   {path:'ticket-management/:ticketId',component:TicketManagementComponent},
//   {path:'ticket-details/:agentId',component:TicketDetailsComponent}
// ];
import { ManagerViewAgentsComponent } from './components/manager-view-agents/manager-view-agents.component';
import { ManagerViewTicketsComponent } from './components/manager-view-tickets/manager-view-tickets.component';
import { ManagerviewfeedbackComponent } from './components/managerviewfeedback/managerviewfeedback.component';
import { SupportAgentManagementComponent } from './components/support-agent-management/support-agent-management.component';

const routes: Routes = [{path:'viewAgents',component:ManagerViewAgentsComponent},
{path:'tickets',component:ManagerViewTicketsComponent},
{path:'feedbacks',component: ManagerviewfeedbackComponent},
{path:'createAgent',component:SupportAgentManagementComponent}];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
