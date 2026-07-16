import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, of } from 'rxjs';

import { SessionUser, User } from '../models/user.model';

interface UserResponse {
  users: User[];
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly sessionKey = 'backoffice-session';
  private readonly currentUserState = signal<SessionUser | null>(this.readSession());

  readonly currentUser = this.currentUserState.asReadonly();
  readonly isAuthenticated = computed(() => this.currentUserState() !== null);

  constructor(private readonly http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.get<UserResponse>('/dummy/users.json').pipe(
      map(({ users }) => users.find((user) => user.email.toLowerCase() === email.toLowerCase().trim() && user.password === password)),
      map((user) => {
        if (!user) return null;

        const { password: _password, ...sessionUser } = user;
        sessionStorage.setItem(this.sessionKey, JSON.stringify(sessionUser));
        this.currentUserState.set(sessionUser);
        return sessionUser;
      }),
      catchError(() => of(null)),
    );
  }

  logout(): void {
    sessionStorage.removeItem(this.sessionKey);
    this.currentUserState.set(null);
  }

  private readSession(): SessionUser | null {
    try {
      const session = sessionStorage.getItem(this.sessionKey);
      return session ? JSON.parse(session) as SessionUser : null;
    } catch {
      return null;
    }
  }
}
