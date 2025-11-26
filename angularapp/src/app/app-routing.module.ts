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
import { RoleGuard } from './guards/role.guard';
import { ErrorComponent } from './components/error/error.component';

const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: SignupComponent },

  // PUBLIC OR NO AUTH NEEDED
  { path: 'error', component: ErrorComponent }, // if you have one

  // MANAGER ROUTES — ONLY FOR Manager ROLE
  {
    path: 'managerNav',
    component: ManagernavComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Manager'] }
  },
  {
    path: 'manager/dashboard',
    component: ManagerDashboardComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Manager'] }
  },
  {
    path: 'manager/viewSupportAgent',
    component: ManagerViewAgentsComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Manager'] }
  },
  {
    path: 'manager/addSupportAgent',
    component: SupportAgentManagementComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Manager'] }
  },
  {
    path: 'manager/addSupportAgent/:id',
    component: SupportAgentManagementComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Manager'] }
  },
  {
    path: 'manager/viewTickets',
    component: ManagerViewTicketsComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Manager'] }
  },
  {
    path: 'manager/viewFeedbacks',
    component: ManagerviewfeedbackComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Manager'] }
  },

  // CLIENT ROUTES — ONLY FOR Client ROLE
  {
    path: 'clientNav',
    component: CliennavComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Client'] }
  },
  {
    path: 'client/ticketsview',
    component: ClientViewTicketsComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Client'] }
  },
  {
    path: 'client/ticketsview/:id',
    component: ClientViewTicketsComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Client'] }
  },
  {
    path: 'client/addTicket',
    component: TicketManagementComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Client'] }
  },
  {
    path: 'tickets/:id/feedback',
    component: ClientpostfeedbackComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Client'] }
  },
  {
    path: 'client/feedbacks/:id',
    component: ClientviewfeedbackComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Client'] }
  },
  {
    path: 'view-client-tickets/:id',
    component: TicketDetailsComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Client'] }
  },
  {
    path: 'ticket-management/:id',
    component: TicketManagementComponent,
    canMatch: [RoleGuard],
    data: { roles: ['Client', 'Manager'] } // both can edit?
  },

  // FALLBACK
  { path: '**', redirectTo: '' }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
