import { Component, computed, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { take } from 'rxjs';

import { Employee } from '../../core/models/employee.model';
import { EmployeeService } from '../../core/services/employee.service';
import { GroupService } from '../../core/services/group.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { InputComponent } from '../../shared/components/input/input.component';
import { SelectComponent } from '../../shared/components/select/select.component';

function notFutureDate(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  return new Date(control.value).getTime() > Date.now() ? { futureDate: true } : null;
}

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule, ButtonComponent, InputComponent, SelectComponent],
  templateUrl: './employee-form.component.html',
})
export class EmployeeFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly employeeService = inject(EmployeeService);
  private readonly groupService = inject(GroupService);

  protected readonly username = this.route.snapshot.paramMap.get('username');
  protected readonly isEditMode = computed(() => this.username !== null);
  protected readonly maxBirthDate = this.toDateInput(new Date());
  protected readonly groups = signal<string[]>([]);
  protected readonly statuses = ['Active', 'Inactive'];
  protected readonly form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    birthDate: ['', [Validators.required, notFutureDate]],
    basicSalary: ['', [Validators.required, Validators.pattern(/^\d+(\.\d+)?$/), Validators.min(0)]],
    status: ['Active', Validators.required],
    group: ['', Validators.required],
    description: ['', Validators.required],
  });

  constructor() {
    this.groupService.getAll().subscribe((groups) => this.groups.set(groups));

    if (!this.username) return;

    this.employeeService.getAll().pipe(take(1)).subscribe((employees) => {
      const employee = employees.find((item) => item.username === this.username);
      if (!employee) {
        this.router.navigateByUrl('/dashboard');
        return;
      }
      this.form.patchValue({
        ...employee,
        birthDate: this.toDateInput(new Date(employee.birthDate)),
        description: this.toDateInput(new Date(employee.description)),
        basicSalary: String(employee.basicSalary),
      });
    });
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const employee: Employee = {
      ...value,
      basicSalary: Number(value.basicSalary),
      birthDate: new Date(`${value.birthDate}T00:00:00`).toISOString(),
      description: new Date(`${value.description}T00:00:00`).toISOString(),
    };

    if (this.username) {
      this.employeeService.update(this.username, employee);
    } else {
      this.employeeService.create(employee);
    }

    this.router.navigateByUrl('/dashboard');
  }

  protected cancel(): void {
    this.router.navigateByUrl('/dashboard');
  }

  private toDateTimeLocal(date: Date): string {
    const offset = date.getTimezoneOffset() * 60_000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 16);
  }

  private toDateInput(date: Date): string {
    const offset = date.getTimezoneOffset() * 60_000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 10);
  }
}
