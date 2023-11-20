import {Component, OnInit} from '@angular/core';
import {TagData} from '../../model/TagData';
import {TagService} from '../../services/Tag.service';
import {first} from 'rxjs';

@Component({
  selector: 'fqc-list-tags',
  templateUrl: './list-tags.component.html',
  styleUrls: ['./list-tags.component.less']
})
export class ListTagsComponent implements OnInit {
  tagList: TagData[];

  constructor(private readonly tagService: TagService) {
  }

  ngOnInit(): void {
    this.refreshTagsList();
  }

    private refreshTagsList(): void {

    this.tagService
        .listTags()
        .pipe(first())
        .subscribe((result: TagData[]) => {
          this.tagList = result;
        });
  }
}
