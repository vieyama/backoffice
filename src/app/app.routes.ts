import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { EmployeeFormComponent } from './features/employee-form/employee-form.component';
import { EmployeeDetailComponent } from './features/employee-detail/employee-detail.component';
import { LoginComponent } from './features/login/login.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'login', component: LoginComponent, canActivate: [guestGuard], title: 'Masuk | Backoffice' },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard], title: 'Dashboard | Backoffice' },
  { path: 'employees/new', component: EmployeeFormComponent, canActivate: [authGuard], title: 'Tambah Employee | Backoffice' },
  { path: 'employees/:username/edit', component: EmployeeFormComponent, canActivate: [authGuard], title: 'Update Employee | Backoffice' },
  { path: 'employees/:username', component: EmployeeDetailComponent, canActivate: [authGuard], title: 'Detail Employee | Backoffice' },
  { path: '**', redirectTo: 'dashboard' },
];
