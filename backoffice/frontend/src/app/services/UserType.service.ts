import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Settings} from '../../configuration/settings';
import {UserTypeData} from '../model/UserTypeData';

@Injectable({
  providedIn: 'root'
})
export class UserTypeService {
  constructor(private readonly http: HttpClient) {
  }

  // ...
  createUserType(userType: string): Observable<UserTypeData> {
    return this.http.post<UserTypeData>(`${Settings.API_URL}/userType/create-user-type`, {userType: userType});
  }

  listUserTypes(): Observable<UserTypeData[]> {
    return this.http.get<UserTypeData[]>(`${Settings.API_URL}/userType/list-user-types`);
  }

}
