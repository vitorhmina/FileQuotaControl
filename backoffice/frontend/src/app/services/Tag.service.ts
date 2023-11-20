import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Settings } from '../../configuration/settings';
import { TagData } from '../model/TagData';

@Injectable({
  providedIn: 'root'
})
export class TagService {
  constructor(private readonly http: HttpClient) {}

  createTag(label: string, color: string, companyId: number): Observable<TagData> {
    return this.http.post<TagData>(`${Settings.API_URL}/tag/create`, {
      label: label,
      color: color,
      companyId: companyId
    });
  }

  listTags(): Observable<TagData[]> {
    return this.http.get<TagData[]>(`${Settings.API_URL}/tag/listAll`);
  }

  listCompanyTags(companyId: number): Observable<TagData[]> {
    return this.http.get<TagData[]>(`${Settings.API_URL}/tag/list/${companyId}`);
  }
}
