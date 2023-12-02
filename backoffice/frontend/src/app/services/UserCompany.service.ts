import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Settings } from '../../configuration/settings';
import { UserCompanyData } from '../model/UserCompanyData';

@Injectable({
  providedIn: 'root'
})
export class UserCompanyService {
  constructor(private readonly http: HttpClient) {}

  createUserCompany(role: string, userId: number, companyId: number): Observable<UserCompanyData> {
    return this.http.post<UserCompanyData>(`${Settings.API_URL}/userCompany/create`, {
      role: role,
      userId: userId,
      companyId: companyId
    });
  }
  listUsersInCompany(companyId: number): Observable<UserCompanyData[]> {
    return this.http.get<UserCompanyData[]>(`${Settings.API_URL}/userCompany/list/${companyId}`);
  }

  listUserRoles(): Observable<UserCompanyData[]> {
    return this.http.get<UserCompanyData[]>(`${Settings.API_URL}/userCompany/listUserRoles`);
  }
}
