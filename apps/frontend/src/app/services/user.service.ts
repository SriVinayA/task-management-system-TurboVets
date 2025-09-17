import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, RoleType } from '../models';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly API_BASE = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.API_BASE}/users`);
  }

  getUser(id: string): Observable<User> {
    return this.http.get<User>(`${this.API_BASE}/users/${id}`);
  }

  assignRole(userId: string, roleType: RoleType): Observable<User> {
    return this.http.post<User>(`${this.API_BASE}/users/${userId}/roles`, { roleType });
  }

  removeRole(userId: string, roleType: RoleType): Observable<User> {
    return this.http.delete<User>(`${this.API_BASE}/users/${userId}/roles/${roleType}`);
  }

  toggleUserStatus(userId: string): Observable<User> {
    return this.http.post<User>(`${this.API_BASE}/users/${userId}/toggle-status`, {});
  }
}
