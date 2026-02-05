import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { LoginComponent } from './features/login/login.component';
import { CollaboratorDashboardComponent } from './features/dashboard/collaborator-dashboard/collaborator-dashboard.component';
import { ExpertDashboardComponent } from './features/dashboard/expert-dashboard/expert-dashboard.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard/collaborateur',
    component: CollaboratorDashboardComponent,
    canActivate: [AuthGuard],
    data: { role: 'collaborateur' }
  },
  {
    path: 'dashboard/expert',
    component: ExpertDashboardComponent,
    canActivate: [AuthGuard],
    data: { role: 'expert' }
  },
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
