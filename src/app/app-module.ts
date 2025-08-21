import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './modules/app-routing-module';
import { App } from './app';
import { Departments } from './components/departments/departments';
import { Timesheet } from './components/timesheet/timesheet';
import { Analytics } from './components/analytics/analytics';
import { TopNavbar } from './components/top-navbar/top-navbar';
import { AnalyticsTable } from './components/analytics-table/analytics-table';
import { MaterialModule } from './modules/material-module';
import { FormsModule } from '@angular/forms';
import { provideHttpClient, withFetch, withInterceptorsFromDi } from '@angular/common/http';

import { environment } from './environments/environment';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

@NgModule({
  declarations: [App, Departments, Timesheet, Analytics, TopNavbar, AnalyticsTable],
  imports: [BrowserModule, AppRoutingModule, MaterialModule, FormsModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptorsFromDi()),
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideFirestore(() => getFirestore()),
  ],
  bootstrap: [App],
})
export class AppModule {}
