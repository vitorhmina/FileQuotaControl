import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Settings } from '../../configuration/settings';
import { LinkableData } from '../model/LinkableData';
import {TagData} from "../model/TagData";

@Injectable({
    providedIn: 'root'
})
export class LinkableService {
  constructor(private readonly http: HttpClient) {}

  generateDocumentLink(interval: number, documentId: number): Observable<LinkableData> {
      return this.http.post<LinkableData>(`${Settings.API_URL}/linkable/documentLink`, {
          interval: interval,
          documentId: documentId
      });
  }

  generateFolderLink(interval: number, folderId: number): Observable<LinkableData> {
      return this.http.post<LinkableData>(`${Settings.API_URL}/linkable/folderLink`, {
          interval: interval,
          folderId: folderId
      });
  }

  listFolderLinks(folderId: number): Observable<LinkableData[]> {
    return this.http.get<LinkableData[]>(`${Settings.API_URL}/linkable/list/${folderId}`);
  }

  listDocumentLinks(documentId: number): Observable<LinkableData[]> {
    return this.http.get<LinkableData[]>(`${Settings.API_URL}/linkable/list/${documentId}`);
  }

}
