import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Settings } from '../../configuration/settings';
import { TagAssociationData } from '../model/TagAssociationData';
@Injectable({
  providedIn: 'root'
})
export class TagAssociationService {
  constructor(private readonly http: HttpClient) {}

  assignFolderTag(tagId: number, folderId: number): Observable<TagAssociationData> {
    return this.http.post<TagAssociationData>(`${Settings.API_URL}/tagAssociation/folderTag`, {
      tagId: tagId,
      folderId: folderId
    });
  }

  assignDocumentTag(tagId: number, documentId: number): Observable<TagAssociationData> {
    return this.http.post<TagAssociationData>(`${Settings.API_URL}/tagAssociation/documentTag`, {
      tagId: tagId,
      documentId: documentId
    });
  }
}
