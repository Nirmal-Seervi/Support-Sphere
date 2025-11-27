import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ClientViewTicketsComponent } from './components/client-view-tickets/client-view-tickets.component';
import { CliennavComponent } from './components/cliennav/cliennav.component';
import { ClientpostfeedbackComponent } from './components/clientpostfeedback/clientpostfeedback.component';
import { ClientviewfeedbackComponent } from './components/clientviewfeedback/clientviewfeedback.component';
import { ErrorComponent } from './components/error/error.component';
import { HomePageComponent } from './components/home-page/home-page.component';
import { LoginComponent } from './components/login/login.component';
import { ManagerDashboardComponent } from './components/manager-dashboard/manager-dashboard.component';
import { ManagerViewAgentsComponent } from './components/manager-view-agents/manager-view-agents.component';
import { ManagerViewTicketsComponent } from './components/manager-view-tickets/manager-view-tickets.component';
import { ManagernavComponent } from './components/managernav/managernav.component';
import { ManagerviewfeedbackComponent } from './components/managerviewfeedback/managerviewfeedback.component';
import { SignupComponent } from './components/signup/signup.component';
import { SupportAgentManagementComponent } from './components/support-agent-management/support-agent-management.component';
import { SupportedAgentsComponent } from './components/supported-agents/supported-agents.component';
import { TicketDetailsComponent } from './components/ticket-details/ticket-details.component';
import { TicketManagementComponent } from './components/ticket-management/ticket-management.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { JwtInterceptor } from './interceptors/jwt.interceptor';
import { RoleGuard } from './guards/role.guard';
import { CNavComponent } from './components/c-nav/c-nav.component';
import { MNavComponent } from './components/m-nav/m-nav.component';
import { DummyComponent } from './dummy/dummy.component';


@NgModule({
  declarations: [
    AppComponent,
    ClientViewTicketsComponent,
    CliennavComponent,
    ClientpostfeedbackComponent,
    ClientviewfeedbackComponent,
    ErrorComponent,
    HomePageComponent,
    LoginComponent,
    ManagerDashboardComponent,
    ManagerViewAgentsComponent,
    ManagerViewTicketsComponent,
    ManagernavComponent,
    ManagerviewfeedbackComponent,
    SignupComponent,
    SupportAgentManagementComponent,
    SupportAgentManagementComponent,
    SupportedAgentsComponent,
    TicketDetailsComponent,
    TicketManagementComponent,
    CNavComponent,
    MNavComponent,
    DummyComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,

  ],
  providers: [
    {
      provide : HTTP_INTERCEPTORS,
      useClass : JwtInterceptor,
      multi : true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }