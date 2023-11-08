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

  // Create a User
  createUser(username: string, firstName: string, lastName: string, email: string, password: string): Observable<UserData> {
    const newUser = {
      username: username,
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: password
    };

    return this.http.post<UserData>(`${Settings.API_URL}/user/create-user`, newUser);
  }

  // List Users
  listUsers(): Observable<UserData[]> {
    return this.http.get<UserData[]>(`${Settings.API_URL}/user/list-users`);
  }
}
