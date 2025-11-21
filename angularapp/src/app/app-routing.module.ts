import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientViewTicketsComponent } from './components/client-view-tickets/client-view-tickets.component';
import { TicketManagementComponent } from './components/ticket-management/ticket-management.component';
import { TicketDetailsComponent } from './components/ticket-details/ticket-details.component';

const routes: Routes = [


  {path:'ticket-management/:ticketId',component:TicketManagementComponent},
  {path:'ticket-details/:agentId',component:TicketDetailsComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
