import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Settings} from '../../configuration/settings';
import {CompanyData} from '../model/CompanyData';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  constructor(private readonly http: HttpClient) {
  }

  // ...
  registerCompany(title: string): Observable<CompanyData> {
    return this.http.post<CompanyData>(`${Settings.API_URL}/company/register`, {title: title});
  }

  listCompanies(): Observable<CompanyData[]> {
    return this.http.get<CompanyData[]>(`${Settings.API_URL}/company/listAll`);
  }

  listOwnedCompanies(): Observable<CompanyData[]> {
    return this.http.get<CompanyData[]>(`${Settings.API_URL}/company/listOwned`);
  }

  listUserEnrolledCompanies(): Observable<CompanyData[]> {
    return this.http.get<CompanyData[]>(`${Settings.API_URL}/company/list`);
  }

}
