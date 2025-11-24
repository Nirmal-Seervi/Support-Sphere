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
import { TicketManagementComponent } from './components/ticket-management/ticket-management.component';
import { ClientViewTicketsComponent } from './components/client-view-tickets/client-view-tickets.component';
const routes: Routes = [
  {path:'',component:LoginComponent},
  {path:'home',component:HomePageComponent},
  {path:'register',component:SignupComponent},
  {path:'viewSupportAgent',component:ManagerViewAgentsComponent},
  {path:'managerNav',component:ManagernavComponent},
  {path:'clientNav',component:CliennavComponent},
  {path:'support-agent',component:SupportAgentManagementComponent},
  {path: 'support-agent/:id', component: SupportAgentManagementComponent},
  {path: 'create-ticket',component: TicketManagementComponent},
  {path: 'view-tickets',component:ClientViewTicketsComponent}


];
 
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
 
 