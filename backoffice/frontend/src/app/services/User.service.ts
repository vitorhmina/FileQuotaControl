import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Settings } from '../../configuration/settings';
import { UserData } from '../model/UserData';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private readonly http: HttpClient) {
  }

  // Register a User
  registerUser(username: string, firstName: string, lastName: string, email: string, password: string): Observable<UserData> {
    const newUser = {
      username: username,
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: password
    };

    return this.http.post<UserData>(`${Settings.API_URL}/user/register`, newUser);
  }

  // List Users
  listUsers(): Observable<UserData[]> {
    return this.http.get<UserData[]>(`${Settings.API_URL}/user/list`);
  }

  // Delete User
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${Settings.API_URL}/user/delete/${id}`);
  }

  // Create a User by Admin
  createUser(username: string, firstName: string, lastName: string, email: string, password: string, userTypeId: number): Observable<UserData> {
    const newUser = {
      username: username,
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: password,
      userTypeId: userTypeId
    };

    return this.http.post<UserData>(`${Settings.API_URL}/user/create`, newUser);
  }

  // Update User
  updateUser(userId: number, username: string, firstName: string, lastName: string, email: string, userTypeId: number): Observable<UserData> {
    const updatedUser = {
      userId: userId,
      username: username,
      firstName: firstName,
      lastName: lastName,
      email: email,
      userTypeId: userTypeId
    };

    return this.http.put<UserData>(`${Settings.API_URL}/user/update`, updatedUser);
  }

  // Get User by ID
  getUserById(userId: number): Observable<UserData> {
    return this.http.get<UserData>(`${Settings.API_URL}/user/get/${userId}`);
  }
}
