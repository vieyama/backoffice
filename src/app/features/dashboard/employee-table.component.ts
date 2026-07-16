import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import { Employee } from '../../core/models/employee.model';
import { EmployeeService } from '../../core/services/employee.service';
import { LucideArrowDown, LucideArrowUp, LucideArrowUpDown, LucideDynamicIcon, LucideEye, LucidePencil, LucideSearch, LucideTrash2, LucideUserPlus } from '@lucide/angular';
import { ButtonComponent } from '../../shared/components/button/button.component';

type SortKey = keyof Employee;
type SortDirection = 'asc' | 'desc';

@Component({
  selector: 'app-employee-table',
  imports: [LucideSearch, LucideUserPlus, LucideEye, LucidePencil, LucideTrash2, LucideDynamicIcon, ButtonComponent, CurrencyPipe, DatePipe],
  templateUrl: './employee-table.component.html',
})
export class EmployeeTableComponent {
  private readonly employeeService = inject(EmployeeService);
  private readonly router = inject(Router);
  private readonly pageSize = 5;

  protected readonly employees = signal<Employee[]>([]);
  protected readonly searchTerm = signal('');
  protected readonly sortKey = signal<SortKey>('firstName');
  protected readonly sortDirection = signal<SortDirection>('asc');
  protected readonly page = signal(1);

  protected readonly filteredEmployees = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const employees = term
      ? this.employees().filter((employee) => Object.values(employee).some((value) => String(value).toLowerCase().includes(term)))
      : this.employees();

    return [...employees].sort((a, b) => this.compare(a[this.sortKey()], b[this.sortKey()]));
  });

  protected readonly totalPages = computed(() => Math.max(1, Math.ceil(this.filteredEmployees().length / this.pageSize)));
  protected readonly visibleEmployees = computed(() => {
    const currentPage = Math.min(this.page(), this.totalPages());
    const start = (currentPage - 1) * this.pageSize;
    return this.filteredEmployees().slice(start, start + this.pageSize);
  });
  protected readonly startRow = computed(() => this.filteredEmployees().length ? (Math.min(this.page(), this.totalPages()) - 1) * this.pageSize + 1 : 0);
  protected readonly endRow = computed(() => Math.min(this.startRow() + this.pageSize - 1, this.filteredEmployees().length));

  constructor() {
    this.employeeService.getAll().subscribe((employees) => this.employees.set(employees));
  }

  protected updateSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
    this.page.set(1);
  }

  protected addEmployee(): void {
    this.router.navigateByUrl('/employees/new');
  }

  protected viewEmployee(username: string): void {
    this.router.navigate(['/employees', username]);
  }

  protected editEmployee(username: string): void {
    this.router.navigate(['/employees', username, 'edit']);
  }

  protected deleteEmployee(employee: Employee): void {
    if (!confirm(`Hapus employee ${employee.firstName} ${employee.lastName}?`)) return;
    this.employeeService.delete(employee.username);
  }

  protected sort(column: SortKey): void {
    if (this.sortKey() === column) {
      this.sortDirection.update((direction) => direction === 'asc' ? 'desc' : 'asc');
    } else {
      this.sortKey.set(column);
      this.sortDirection.set('asc');
    }
    this.page.set(1);
  }

  protected goToPage(page: number): void {
    this.page.set(Math.min(Math.max(page, 1), this.totalPages()));
  }

  protected sortIcon(column: SortKey) {
    if (this.sortKey() !== column) return LucideArrowUpDown;
    return this.sortDirection() === 'asc' ? LucideArrowUp : LucideArrowDown;
  }

  private compare(a: string | number, b: string | number): number {
    const comparison = typeof a === 'number'
      ? a - (b as number)
      : String(a).localeCompare(String(b));
    return this.sortDirection() === 'asc' ? comparison : -comparison;
  }
}
