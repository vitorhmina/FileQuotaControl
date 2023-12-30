import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Settings } from '../../configuration/settings';
import { FolderData } from '../model/FolderData';

@Injectable({
    providedIn: 'root'
})
export class FolderService {
  constructor(private readonly http: HttpClient) {}
  createFolder(name: string, companyId: number, folderId: number): Observable<FolderData> {
    return this.http.post<FolderData>(`${Settings.API_URL}/folder/create`, {
        name: name,
        companyId: companyId,
        folderId: folderId
    });
  }
  getFolderById(folderId: number): Observable<FolderData> {
    return this.http.get<FolderData>(`${Settings.API_URL}/folder/get/${folderId}`);
  }

  getRootFolderById(companyId: number): Observable<FolderData> {
     return this.http.get<FolderData>(`${Settings.API_URL}/folder/getRoot/${companyId}`);
  }
  listCompanyFolders(companyId: number): Observable<FolderData[]> {
    return this.http.get<FolderData[]>(`${Settings.API_URL}/folder/list/${companyId}`);
  }

  listFoldersInsideFolder(folderId: number): Observable<FolderData[]> {
      return this.http.get<FolderData[]>(`${Settings.API_URL}/folder/listFolders/${folderId}`);
  }

  listFoldersInsideRootFolder(companyId: number): Observable<FolderData[]> {
      return this.http.get<FolderData[]>(`${Settings.API_URL}/folder/listRootFolders/${companyId}`);
  }

  listCompanyDeletedFolders(companyId: number): Observable<FolderData[]> {
      return this.http.get<FolderData[]>(`${Settings.API_URL}/deletedItem/listDeletedFolders/${companyId}`);
  }

  listDeletedFoldersByFolder(folderId: number): Observable<FolderData[]> {
      return this.http.get<FolderData[]>(`${Settings.API_URL}/deletedItem/listDeletedFoldersByFolder/${folderId}`);
  }

  listCompanyArchivedFolders(companyId: number): Observable<FolderData[]> {
      return this.http.get<FolderData[]>(`${Settings.API_URL}/archivedItem/listArchivedFolders/${companyId}`);
  }

  listArchivedFoldersByFolder(folderId: number): Observable<FolderData[]> {
      return this.http.get<FolderData[]>(`${Settings.API_URL}/archivedItem/listArchivedFoldersByFolder/${folderId}`);
  }

  updateFolderName(folderId: number, newName: string): Observable<FolderData> {
  return this.http.put<FolderData>(`${Settings.API_URL}/folder/update/${folderId}`, {
    newName: newName
  });
  }

  moveFolder(folderId: number, newFolderId: number): Observable<FolderData> {
  return this.http.put<FolderData>(`${Settings.API_URL}/folder/move/${folderId}`, {
    newFolderId: newFolderId
  });
  }

  deleteFolder(folderId: number): Observable<void> {
      return this.http.delete<void>(`${Settings.API_URL}/folder/delete/${folderId}`);
  }

  archiveFolder(folderId: number): Observable<void> {
    return this.http.put<void>(`${Settings.API_URL}/folder/archive/${folderId}`, {});
  }

  restoreDeletedFolder(folderId: number): Observable<FolderData> {
      return this.http.put<FolderData>(`${Settings.API_URL}/deletedItem/restoreDeletedFolder/${folderId}`, {});
  }
}
