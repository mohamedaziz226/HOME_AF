import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/user';

/**
 * Basic user information shown to administrators.
 * The password is intentionally excluded for security (even though this is
 * an educational project, we never expose passwords in the UI).
 */
export interface UserInfo {
  id: number;
  fullName: string;
  email: string;
  role: string;
  createdAt: string;
}

const API_URL = 'http://localhost:3000/users';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private http: HttpClient) {}

  /** Get all registered users (admin only). */
  getUsers(): Observable<UserInfo[]> {
    return this.http.get<User[]>(API_URL).pipe(
      map(users =>
        users.map(u => ({
          id: u.id,
          fullName: u.fullName,
          email: u.email,
          role: u.role,
          createdAt: u.createdAt
        }))
      )
    );
  }
}
