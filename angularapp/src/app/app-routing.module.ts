import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientViewTicketsComponent } from './components/client-view-tickets/client-view-tickets.component';
import { TicketManagementComponent } from './components/ticket-management/ticket-management.component';
import { TicketDetailsComponent } from './components/ticket-details/ticket-details.component';
import { SupportedAgentsComponent } from './components/supported-agents/supported-agents.component';
import { HomePageComponent } from './components/home-page/home-page.component';
import { ClientviewfeedbackComponent } from './components/clientviewfeedback/clientviewfeedback.component';
import { ClientpostfeedbackComponent } from './components/clientpostfeedback/clientpostfeedback.component';

const routes: Routes = [

  {path:'ticket-management/:ticketId',component:TicketManagementComponent},
  {path:'ticket-details/:agentId',component:TicketDetailsComponent},
  {path:'agentsview/:id',component:SupportedAgentsComponent},
  {path:'ticketsview/:id',component:TicketDetailsComponent},
  { path: 'client/home',component:HomePageComponent },         // create or use any component
  { path: 'client/view-tickets',component: ClientViewTicketsComponent },
  { path: 'client/view-agents',     component: TicketDetailsComponent },  // create this if needed
  { path: 'client/feedbacks',       component: ClientviewfeedbackComponent },
  { path: 'client/post-feedback',   component: ClientpostfeedbackComponent },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
