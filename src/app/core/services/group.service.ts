import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

interface GroupResponse {
  groups: string[];
}

@Injectable({ providedIn: 'root' })
export class GroupService {
  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<string[]> {
    return this.http.get<GroupResponse>('/dummy/groups.json').pipe(map((response) => response.groups));
  }
}
