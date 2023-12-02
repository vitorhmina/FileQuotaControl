import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Settings } from '../../configuration/settings';
import { UserData } from '../model/UserData';
import {TagData} from "../model/TagData";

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

  listCompanyUsers(companyId: number): Observable<UserData[]> {
    return this.http.get<UserData[]>(`${Settings.API_URL}/user/list/${companyId}`);
  }

}
