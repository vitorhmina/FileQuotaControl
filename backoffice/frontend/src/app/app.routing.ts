import {Route, RouterModule, Routes} from '@angular/router';
import {NgModule} from '@angular/core';
import {HomeComponent} from './view/home/home.component';
import {SaveBookmarkComponent} from './view/save-bookmark/save-bookmark.component';
import {MyBookmarksComponent} from './view/my-bookmarks/my-bookmarks.component';
import {CreateUserTypeComponent} from './view/create-user-type/create-user-type.component';
import {ListUserTypesComponent} from './view/list-user-types/list-user-types.component';
import {CreateUserComponent} from './view/create-user/create-user.component';
import {ListUsersComponent} from './view/list-users/list-users.component';
import {CommonComponent} from './components/common/common.component';
import {LoginComponent} from './view/login/login.component';
import {LogoutComponent} from './view/logout/logout.component';
import {AuthenticationGuard} from './guards/authentication.guard';
import {ApiIndexComponent} from "./view/api-index/api-index.component";

export const viewsRoutes: Route[] = [{
  path: 'home',
  canActivate: [AuthenticationGuard],
  data: {permissions: {only: []}},
  component: HomeComponent
},
  {
    path: 'api-index',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ApiIndexComponent
  },
  {
    path: 'save',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: SaveBookmarkComponent
  },
  {
    path: 'create-user-type',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: CreateUserTypeComponent
  },
  {
    path: 'list-user-types',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListUserTypesComponent
  },
  {
    path: 'create-user',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: CreateUserComponent
  },
  {
    path: 'list-users',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListUsersComponent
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
