import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import { Employee } from '../models/employee.model';

interface EmployeeResponse {
  employees: Employee[];
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly employeesSubject = new BehaviorSubject<Employee[]>([]);
  private hasLoaded = false;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Employee[]> {
    if (this.hasLoaded) return this.employeesSubject.asObservable();

    this.hasLoaded = true;
    return this.http.get<EmployeeResponse>('/dummy/employees.json').pipe(
      map((response) => response.employees),
      tap((employees) => this.employeesSubject.next(employees)),
    );
  }

  create(employee: Employee): void {
    this.employeesSubject.next([...this.employeesSubject.value, employee]);
  }

  update(username: string, employee: Employee): void {
    this.employeesSubject.next(this.employeesSubject.value.map((item) => item.username === username ? employee : item));
  }

  delete(username: string): void {
    this.employeesSubject.next(this.employeesSubject.value.filter((employee) => employee.username !== username));
  }
}
