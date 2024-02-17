import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {catchError, Observable, tap} from 'rxjs';
import { Settings } from '../../configuration/settings';
import { LinkableData } from '../model/LinkableData';
import {FolderData} from "../model/FolderData";
@Injectable({
  providedIn: 'root'
})
export class LinkableService {
  constructor(private readonly http: HttpClient) {}

  generatePublicDocumentLink(interval: number, documentId: number): Observable<LinkableData> {
    return this.http.post<LinkableData>(`${Settings.API_URL}/linkable/public/documentLink`, {
      interval: interval,
      documentId: documentId
    });
  }

  generatePublicFolderLink(interval: number, folderId: number): Observable<LinkableData> {
    return this.http.post<LinkableData>(`${Settings.API_URL}/linkable/public/folderLink`, {
      interval: interval,
      folderId: folderId
    });
  }

  generateCompanyDocumentLink(interval: number, documentId: number, companyId: number): Observable<LinkableData> {
    return this.http.post<LinkableData>(`${Settings.API_URL}/linkable/company/documentLink`, {
      interval: interval,
      documentId: documentId,
      companyId: companyId
    });
  }

  generateCompanyFolderLink(interval: number, folderId: number, companyId: number): Observable<LinkableData> {
    return this.http.post<LinkableData>(`${Settings.API_URL}/linkable/company/folderLink`, {
      interval: interval,
      folderId: folderId,
      companyId: companyId
    });
  }

  getLinkableById(linkableId: number): Observable<LinkableData> {
    return this.http.get<LinkableData>(`${Settings.API_URL}/linkable/get/${linkableId}`);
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

    return this.http.get(`${Settings.API_URL}/download/public/${publicLink}`, {
      responseType: 'blob',
    }).pipe(
      catchError((error: any) => {
        console.error('Error during document download:', error);
        throw error;
      })
    );
  }

  downloadCompanyLinkable(publicLink: string, companyId: number): Observable<Blob> {
    console.log(companyId)
    return this.http.get(`${Settings.API_URL}/download/company/${companyId}/${publicLink}`, {
      responseType: 'blob',
    }).pipe(
        catchError((error: any) => {
          console.error('Error during document download:', error);
          throw error;
        })
    );
  }
}
