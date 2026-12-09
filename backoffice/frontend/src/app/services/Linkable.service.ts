import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders, HttpResponse} from '@angular/common/http';
import {catchError, map, Observable, tap} from 'rxjs';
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
      responseType: 'blob', observe: 'response',
    }).pipe(
      tap(response => this.saveFile(response)),
      map(response => response.body),
      catchError((error: any) => {
        console.error('Error during document download:', error);
        throw error;
      })
    );
  }

  downloadCompanyLinkable(publicLink: string, companyId: number): Observable<Blob> {
    console.log(companyId)
    return this.http.get(`${Settings.API_URL}/download/company/${companyId}/${publicLink}`, {
      responseType: 'blob', observe: 'response',
    }).pipe(
      tap(response => this.saveFile(response)),
      map(response => response.body),
        catchError((error: any) => {
          console.error('Error during document download:', error);
          throw error;
        })
    );
  }

  // Saves a download in the browser, under the name the server gives it. Before, the backend
  // wrote the file into the Downloads folder of the machine it ran on, so this only seemed to
  // work when the backend ran on the same computer.
  private saveFile(response: HttpResponse<Blob>): void {
    const header = response.headers.get('Content-Disposition') || '';
    const match = /filename\*=UTF-8''([^;]+)/.exec(header);
    const name = match ? decodeURIComponent(match[1]) : 'download';
    const url = URL.createObjectURL(response.body);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  }
}
