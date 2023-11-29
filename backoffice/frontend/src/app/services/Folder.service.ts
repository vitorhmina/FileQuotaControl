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

    listCompanyFolders(companyId: number): Observable<FolderData[]> {
        return this.http.get<FolderData[]>(`${Settings.API_URL}/folder/list/${companyId}`);
    }
}
