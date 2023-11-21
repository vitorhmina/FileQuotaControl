import {Injectable} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {DocumentData} from "../model/DocumentData";
import {Settings} from "../../configuration/settings";

@Injectable({
    providedIn: 'root'
})
export class DocumentService {
    constructor(private readonly http: HttpClient) {}

    createDocument(title: string, description: string, folderId: number): Observable<DocumentData> {
        return this.http.post<DocumentData>(`${Settings.API_URL}/document/create`, {
            title: title,
            description: description,
            folderId: folderId
        });
    }

    listFolderDocuments(folderId: number): Observable<DocumentData[]> {
        return this.http.get<DocumentData[]>(`${Settings.API_URL}/document/list/${folderId}`);
    }
}
