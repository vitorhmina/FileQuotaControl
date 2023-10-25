import {Route, RouterModule, Routes} from '@angular/router';
import {NgModule} from '@angular/core';
import {HomeComponent} from './view/home/home.component';
import {SaveBookmarkComponent} from './view/save-bookmark/save-bookmark.component';
import {MyBookmarksComponent} from './view/my-bookmarks/my-bookmarks.component';
import {CommonComponent} from './components/common/common.component';
import {LoginComponent} from './view/login/login.component';
import {LogoutComponent} from './view/logout/logout.component';
import {AuthenticationGuard} from './guards/authentication.guard';

export const viewsRoutes: Route[] = [{
  path: 'home',
  canActivate: [AuthenticationGuard],
  data: {permissions: {only: []}},
  component: HomeComponent
},
  {
    path: 'save',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: SaveBookmarkComponent
  },
  {
    path: 'my-bookmarks',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: MyBookmarksComponent
  }
];

export const routes: Routes = [
  {path: 'login', component: LoginComponent},
  {path: 'logout', component: LogoutComponent},
  {path: 'app', component: CommonComponent, children: viewsRoutes},
  {path: '**', redirectTo: '/app/home'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {useHash: true})],
  exports: [RouterModule]
})

export class AppRoutingModule {
}
