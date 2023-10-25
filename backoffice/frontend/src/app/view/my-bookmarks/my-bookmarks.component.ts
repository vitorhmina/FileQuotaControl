import {Component, OnInit} from '@angular/core';
import {BookmarkData} from '../../model/BookmarkData';
import {BookmarkService} from '../../services/bookmark.service';
import {first} from 'rxjs';

@Component({
  selector: 'fqc-my-bookmarks',
  templateUrl: './my-bookmarks.component.html',
  styleUrls: ['./my-bookmarks.component.less']
})
export class MyBookmarksComponent implements OnInit {
  bookmarkList: BookmarkData[];

  constructor(private readonly bookmarkService: BookmarkService) {
  }

  ngOnInit(): void {
    this.bookmarkService.retrieveBookmarksSample().pipe(first()).subscribe((result: BookmarkData[]) => {
      this.bookmarkList = result;
    });
  }
}
