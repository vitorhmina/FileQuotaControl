import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Settings} from "../../configuration/settings";
import {BookmarkData} from "../model/BookmarkData";

@Injectable({
  providedIn: 'root'
})
export class BookmarkService {
  constructor(private readonly http: HttpClient) {
  }

  // ...
  saveBookmarkSample(url: string, title: string): Observable<BookmarkData> {
    return this.http.post<BookmarkData>(`${Settings.API_URL}/bookmark/create-bookmark`, {url: url, title: title});
  }

  // ...
  retrieveBookmarksSample(): Observable<BookmarkData[]> {
    return this.http.get<BookmarkData[]>(`${Settings.API_URL}/bookmark/all-bookmarks`);
  }
}
