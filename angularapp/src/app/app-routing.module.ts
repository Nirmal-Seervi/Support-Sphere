import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ManagerViewAgentsComponent } from './components/manager-view-agents/manager-view-agents.component';

const routes: Routes = [{path:'viewAgents',component:ManagerViewAgentsComponent}];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
