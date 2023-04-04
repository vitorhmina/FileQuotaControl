import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {RouterModule} from '@angular/router';
import {NgxPermissionsModule} from 'ngx-permissions';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ModalModule} from 'ngx-bootstrap';
import {HomeComponent} from './home/home.component';
import {SaveBookmarkComponent} from './save-bookmark/save-bookmark.component';
import {MyBookmarksComponent} from './my-bookmarks/my-bookmarks.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    ModalModule.forRoot(),
    TranslateModule.forChild(),
    NgxPermissionsModule,
    ReactiveFormsModule,
    FormsModule
  ],
  declarations: [
    HomeComponent,
    SaveBookmarkComponent,
    MyBookmarksComponent
  ]
})
export class ViewModule {
}
