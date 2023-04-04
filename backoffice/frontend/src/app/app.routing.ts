import {Route, RouterModule, Routes} from '@angular/router';
import {NgModule} from '@angular/core';
import {HomeComponent} from "./view/home/home.component";
import {SaveBookmarkComponent} from "./view/save-bookmark/save-bookmark.component";
import {MyBookmarksComponent} from "./view/my-bookmarks/my-bookmarks.component";
import {CommonComponent} from "./components/common/common.component";

export const viewsRoutes: Route[] = [
  {
    path: 'home',
    data: {
      permissions: {only: []},
      label: 'menu.title.home',
      icon: ''
    },
    component: HomeComponent
  },
  {
    path: 'save',
    data: {
      permissions: {only: []},
      label: 'menu.title.save',
      icon: ''
    },
    component: SaveBookmarkComponent
  },
  {
    path: 'my-bookmarks',
    data: {
      permissions: {only: []},
      label: 'menu.title.bookmarks',
      icon: ''
    },
    component: MyBookmarksComponent
  }
];

export const routes: Routes = [
  {path: 'app', component: CommonComponent, children: viewsRoutes},
  {path: '**', redirectTo: '/app/home'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {useHash: true})],
  exports: [RouterModule]
})

export class AppRoutingModule {
}
