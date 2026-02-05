import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './features/login/login.component';
import { CollaboratorDashboardComponent } from './features/dashboard/collaborator-dashboard/collaborator-dashboard.component';
import { ExpertDashboardComponent } from './features/dashboard/expert-dashboard/expert-dashboard.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    CollaboratorDashboardComponent,
    ExpertDashboardComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
