import { Routes } from '@angular/router';
import { JobRequestsComponent } from './pages/job-requests/job-requests.component';

export const RECRUITMENT_ROUTES: Routes = [
  { path: '', component: JobRequestsComponent },
  { path: 'requests', component: JobRequestsComponent },
];
