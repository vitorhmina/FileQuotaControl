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
import {LoginComponent} from './login/login.component';
import {LogoutComponent} from './logout/logout.component';

import {CreateUserTypeComponent} from "./create-user-type/create-user-type.component";
import {ListUserTypesComponent} from "./list-user-types/list-user-types.component";

import {RegisterUserComponent} from "./register-user/register-user.component";

import {CreateUserComponent} from "./create-user/create-user.component";
import {ListUsersComponent} from "./list-users/list-users.component";

import {RegisterCompanyComponent} from "./register-company/register-company.component";
import {ListCompaniesComponent} from "./list-companies/list-companies.component";
import {ListOwnedCompaniesComponent} from "./list-owned-companies/list-owned-companies.component";

import {CreateUserCompanyComponent} from "./create-user-company/create-user-company.component";
import {ListCompanyEmployeesComponent} from "./list-company-employees/list-company-employees.component";
import {ListUserRolesComponent} from "./list-user-roles/list-user-roles.component";

import {CreateTagComponent} from "./create-tag/create-tag.component";
import {ListTagsComponent} from "./list-tags/list-tags.component";
import {ListCompanyTagsComponent} from "./list-company-tags/list-company-tags.component";

import {AssignFolderTagComponent} from "./assign-folder-tag/assign-folder-tag.component";
import {AssignDocumentTagComponent} from "./assign-document-tag/assign-document-tag.component";

import {CreateFolderComponent} from "./create-folder/create-folder.component";
import {ListCompanyFoldersComponent} from "./list-company-folders/list-company-folders.component";

import {CreateDocumentComponent} from "./create-document/create-document.component";
import {ListFolderDocumentsComponent} from "./list-folder-documents/list-folder-documents.component";

import {GenerateFolderLinkComponent} from "./generate-folder-link/generate-folder-link.component";
import {GenerateDocumentLinkComponent} from "./generate-document-link/generate-document-link.component";
import {ListFolderLinksComponent} from "./list-folder-links/list-folder-links.component";
import {ListDocumentLinksComponent} from "./list-document-links/list-document-links.component";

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
    MyBookmarksComponent,
    CreateUserTypeComponent,
    ListUserTypesComponent,
    CreateUserComponent,
    ListUsersComponent,
    RegisterCompanyComponent,
    RegisterUserComponent,
    ListCompaniesComponent,
    ListOwnedCompaniesComponent,
    CreateUserCompanyComponent,
    ListCompanyEmployeesComponent,
    ListUserRolesComponent,
    CreateTagComponent,
    ListTagsComponent,
    ListCompanyTagsComponent,
    AssignFolderTagComponent,
    AssignDocumentTagComponent,
    CreateFolderComponent,
    ListCompanyFoldersComponent,
    CreateDocumentComponent,
    ListFolderDocumentsComponent,
    GenerateFolderLinkComponent,
    GenerateDocumentLinkComponent,
    ListFolderLinksComponent,
    ListDocumentLinksComponent,
    LoginComponent,
    LogoutComponent
  ]
})
export class ViewModule {
}
