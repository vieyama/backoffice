import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { take } from 'rxjs';

import { Employee } from '../../core/models/employee.model';
import { EmployeeService } from '../../core/services/employee.service';
import { HeaderComponent } from '../../shared/components/header/header.component';

@Component({
  selector: 'app-employee-detail',
  imports: [RouterLink, CurrencyPipe, DatePipe, HeaderComponent],
  templateUrl: './employee-detail.component.html',
})
export class EmployeeDetailComponent {
  private readonly employeeService = inject(EmployeeService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly employee = signal<Employee | null>(null);

  constructor() {
    const username = this.route.snapshot.paramMap.get('username');
    this.employeeService.getAll().pipe(take(1)).subscribe((employees) => {
      const employee = employees.find((item) => item.username === username) ?? null;
      this.employee.set(employee);
      if (!employee) this.router.navigateByUrl('/dashboard');
    });
  }
}
