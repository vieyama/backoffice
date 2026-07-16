import { Component, inject } from '@angular/core';

import { AuthService } from '../../core/services/auth.service';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { EmployeeTableComponent } from './employee-table.component';

@Component({
  selector: 'app-dashboard',
  imports: [HeaderComponent, EmployeeTableComponent],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  protected readonly auth = inject(AuthService);
}
