import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { User } from '../models/user';

/**
 * Base URL of the JSON Server REST API.
 * JSON Server must be running on http://localhost:3000 (npm run server).
 */
const API_URL = 'http://localhost:3000/users';

/** localStorage key used to keep the logged-in user session. */
const SESSION_KEY = 'furniture_store_session';

/**
 * User data kept in the session (password is never stored in localStorage).
 */
export type SessionUser = Omit<User, 'password'>;

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private sessionSubject = new BehaviorSubject<SessionUser | null>(this.getStoredSession());

  constructor(private http: HttpClient) {}

  /** Read the stored session from localStorage. */
  private getStoredSession(): SessionUser | null {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as SessionUser) : null;
    } catch {
      return null;
    }
  }

  /** Save the session to localStorage and notify subscribers. */
  private setSession(user: SessionUser | null): void {
    this.sessionSubject.next(user);
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }

  /**
   * Register a new customer account.
   * Always creates a customer role (visitors cannot create admin accounts).
   */
  register(fullName: string, email: string, password: string): Observable<User> {
    const newUser: Omit<User, 'id'> = {
      fullName,
      email,
      password,
      role: 'customer',
      createdAt: new Date().toISOString()
    };
    return this.http.post<User>(API_URL, newUser);
  }

  /**
   * Login: find a user by email and password.
   * Stores the user (without password) in localStorage on success.
   */
  login(email: string, password: string): Observable<SessionUser | null> {
    return this.http.get<User[]>(`${API_URL}?email=${encodeURIComponent(email)}`).pipe(
      map(users => {
        const user = users.find(u => u.password === password);
        if (user) {
          const { password: _pw, ...sessionUser } = user;
          this.setSession(sessionUser as SessionUser);
          return sessionUser as SessionUser;
        } else {
          this.setSession(null);
          return null;
        }
      })
    );
  }

  /** Logout: clear the session. */
  logout(): void {
    this.setSession(null);
  }

  /** Observe the current session (emits on login/logout/refresh). */
  get session$(): Observable<SessionUser | null> {
    return this.sessionSubject.asObservable();
  }

  /** Get the current session user synchronously. */
  getCurrentUser(): SessionUser | null {
    return this.sessionSubject.value;
  }

  /** Is a user currently logged in? */
  isLoggedIn(): boolean {
    return !!this.sessionSubject.value;
  }

  /** Is the current user an administrator? */
  isAdmin(): boolean {
    return this.sessionSubject.value?.role === 'admin';
  }
}
