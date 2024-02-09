import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {catchError, Observable, tap} from 'rxjs';
import { Settings } from '../../configuration/settings';
import { LinkableData } from '../model/LinkableData';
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
    return this.http.get<LinkableData[]>(`${Settings.API_URL}/linkable/listFolder/${folderId}`);
  }

  listDocumentLinks(documentId: number): Observable<LinkableData[]> {
    return this.http.get<LinkableData[]>(`${Settings.API_URL}/linkable/list/${documentId}`);
  }

  deleteLink(linkableId: number): Observable<LinkableData[]> {
    return this.http.delete<LinkableData[]>(`${Settings.API_URL}/linkable/delete/${linkableId}`);
  }

  downloadPublicLinkable(publicLink: string): Observable<Blob> {

    return this.http.get(`${Settings.API_URL}/linkable/download/${publicLink}`, {
      responseType: 'blob',
    }).pipe(
      catchError((error: any) => {
        console.error('Error during document download:', error);
        throw error;
      })
    );
  }

  downloadPrivateLinkable(publicLink: string, user): Observable<Blob> {

    return this.http.get(`${Settings.API_URL}/linkable/download/${publicLink}`, {
      responseType: 'blob',
    }).pipe(
        catchError((error: any) => {
          console.error('Error during document download:', error);
          throw error;
        })
    );
  }
}
