import {Component} from '@angular/core';
import {BookmarkService} from '../../services/bookmark.service';
import {first, noop} from 'rxjs';
import {BookmarkData} from '../../model/BookmarkData';
import {Router} from '@angular/router';

@Component({
  selector: 'wfm-save-bookmark',
  templateUrl: './save-bookmark.component.html',
  styleUrls: ['./save-bookmark.component.less']
})
export class SaveBookmarkComponent {
  url: string;
  title: string;

  constructor(private readonly bookmarkService: BookmarkService, private readonly router: Router) {
  }

  onButtonClick(): void {
    this.bookmarkService.saveBookmarkSample(this.url, this.title).pipe(first()).subscribe((result: BookmarkData) => {
      if (result) {
        this.router.navigate(['app', 'home']).then(() => noop());
      }
    });
  }
}
