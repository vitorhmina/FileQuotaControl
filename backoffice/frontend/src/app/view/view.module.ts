import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {RouterModule} from '@angular/router';
import {NgxPermissionsModule} from 'ngx-permissions';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ModalModule} from 'ngx-bootstrap';
import {HomeComponent} from './home/home.component';
import {LoginComponent} from './login/login.component';
import {LogoutComponent} from './logout/logout.component';

import {CreateUserTypeComponent} from "./api-index/create-user-type/create-user-type.component";
import {ListUserTypesComponent} from "./api-index/list-user-types/list-user-types.component";
import {UpdateUserTypeComponent} from "./api-index/update-user-type/update-user-type.component";
import {DeleteUserTypeComponent} from "./api-index/delete-user-type/delete-user-type.component";

import {CreateUserComponent} from "./api-index/create-user/create-user.component";
import {RegisterUserComponent} from "./api-index/register-user/register-user.component";
import {ListUsersComponent} from "./api-index/list-users/list-users.component";
import {UpdateUserComponent} from "./api-index/update-user/update-user.component";
import {DeleteUserComponent} from "./api-index/delete-user/delete-user.component";

import {RegisterCompanyComponent} from "./api-index/register-company/register-company.component";
import {CreateCompanyComponent} from "./api-index/create-company/create-company.component";
import {ListCompaniesComponent} from "./api-index/list-companies/list-companies.component";
import {ListOwnedCompaniesComponent} from "./api-index/list-owned-companies/list-owned-companies.component";
import {ListUserEnrolledCompaniesComponent} from "./api-index/list-user-enrolled-companies/list-user-enrolled-companies.component";
import {UpdateCompanyComponent} from "./api-index/update-company/update-company.component";
import {DeleteCompanyComponent} from "./api-index/delete-company/delete-company.component";


import {CreateUserCompanyComponent} from "./api-index/create-user-company/create-user-company.component";
import {ListCompanyEmployeesComponent} from "./api-index/list-company-employees/list-company-employees.component";
import {ListUserRolesComponent} from "./api-index/list-user-roles/list-user-roles.component";
import {UpdateUserCompanyComponent} from "./api-index/update-user-company/update-user-company.component";
import {DeleteUserCompanyComponent} from "./api-index/delete-user-company/delete-user-company.component";


import {CreateTagComponent} from "./api-index/create-tag/create-tag.component";
import {ListTagsComponent} from "./api-index/list-tags/list-tags.component";
import {ListCompanyTagsComponent} from "./api-index/list-company-tags/list-company-tags.component";
import {ListFolderTagsComponent} from "./api-index/list-folder-tags/list-folder-tags.component";
import {ListDocumentTagsComponent} from "./api-index/list-document-tags/list-document-tags.component";
import {UpdateTagComponent} from "./api-index/update-tag/update-tag.component";
import {DeleteTagComponent} from "./api-index/delete-tag/delete-tag.component";

import {AssignFolderTagComponent} from "./api-index/assign-folder-tag/assign-folder-tag.component";
import {AssignDocumentTagComponent} from "./api-index/assign-document-tag/assign-document-tag.component";
import {UnassignFolderTagComponent} from "./api-index/unassign-folder-tag/unassign-folder-tag.component";
import {UnassignDocumentTagComponent} from "./api-index/unassign-document-tag/unassign-document-tag.component";

import {CreateFolderComponent} from "./api-index/create-folder/create-folder.component";
import {ListCompanyFoldersComponent} from "./api-index/list-company-folders/list-company-folders.component";
import {ListCompanyDeletedFoldersComponent} from "./api-index/list-company-deleted-folders/list-company-deleted-folders.component";
import {UpdateFolderComponent} from "./api-index/update-folder/update-folder.component";
import {MoveFolderComponent} from "./api-index/move-folder/move-folder.component";
import {DeleteFolderComponent} from "./api-index/delete-folder/delete-folder.component";

import {CreateDocumentComponent} from "./api-index/create-document/create-document.component";
import {ListFolderDocumentsComponent} from "./api-index/list-folder-documents/list-folder-documents.component";
import {ListFolderDeletedDocumentsComponent} from "./api-index/list-folder-deleted-documents/list-folder-deleted-documents.component";
import {UpdateDocumentComponent} from "./api-index/update-document/update-document.component";
import {MoveDocumentComponent} from "./api-index/move-document/move-document.component";
import {DeleteDocumentComponent} from "./api-index/delete-document/delete-document.component";

import {GenerateFolderLinkComponent} from "./api-index/generate-folder-link/generate-folder-link.component";
import {GenerateDocumentLinkComponent} from "./api-index/generate-document-link/generate-document-link.component";
import {ListFolderLinksComponent} from "./api-index/list-folder-links/list-folder-links.component";
import {ListDocumentLinksComponent} from "./api-index/list-document-links/list-document-links.component";
import {DownloadDocumentComponent} from "./api-index/download-document/download-document.component";
import {DownloadFolderComponent} from "./api-index/download-folder/download-folder.component";

import {RootViewComponent} from "./root-view/root-view.component";
import {CompanyDetailsComponent} from "./company-details/company-details.component";
import {UserDetailsComponent} from "./user-details/user-details.component";
import {RegisterComponent} from "./register/register.component";
import {CompanyEmployeesComponent} from "./company-employees/company-employees.component";
import {AddUserComponent} from "./add-user/add-user.component";
import {RecyclingViewComponent} from "./recycling-view/recycling-view.component";
import {RootFolderViewComponent} from "./root-folder-view/root-folder-view.component";
import {RecyclingFolderViewComponent} from "./recycling-folder-view/recycling-folder-view.component";
import {ArchiveViewComponent} from "./archive-view/archive-view.component";
import {ArchiveFolderViewComponent} from "./archive-folder-view/archive-folder-view.component";
import {UserListComponent} from "./user-list/user-list.component";
import {AdminCreateUserComponent} from "./admin-create-user/admin-create-user.component";
import {CompanyListComponent} from "./company-list/company-list.component";
import {AdminCreateCompanyComponent} from "./admin-create-company/admin-create-company.component";
import {FolderTagComponent} from "./folder-tag/folder-tag.component";
import {DocumentTagComponent} from "./document-tag/document-tag.component";
import {FolderLinkListComponent} from "./folder-link-list/folder-link-list.component";
import {DocumentLinkListComponent} from "./document-link-list/document-link-list.component";
import {AddFolderComponent} from "./add-folder/add-folder.component";
import {AddDocumentComponent} from "./add-document/add-document.component";
import {UserCreateCompanyComponent} from "./user-create-company/user-create-company.component";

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
    RootViewComponent,
    CreateUserTypeComponent,
    ListUserTypesComponent,
    UpdateUserTypeComponent,
    DeleteUserTypeComponent,
    CreateUserComponent,
    RegisterUserComponent,
    ListUsersComponent,
    UpdateUserComponent,
    DeleteUserComponent,
    UserDetailsComponent,
    RegisterCompanyComponent,
    CreateCompanyComponent,
    ListCompaniesComponent,
    ListOwnedCompaniesComponent,
    ListUserEnrolledCompaniesComponent,
    UpdateCompanyComponent,
    DeleteCompanyComponent,
    CompanyDetailsComponent,
    CreateUserCompanyComponent,
    ListCompanyEmployeesComponent,
    ListUserRolesComponent,
    UpdateUserCompanyComponent,
    DeleteUserCompanyComponent,
    CreateTagComponent,
    ListTagsComponent,
    ListCompanyTagsComponent,
    ListFolderTagsComponent,
    ListDocumentTagsComponent,
    UpdateTagComponent,
    DeleteTagComponent,
    AssignFolderTagComponent,
    AssignDocumentTagComponent,
    UnassignFolderTagComponent,
    UnassignDocumentTagComponent,
    CreateFolderComponent,
    ListCompanyFoldersComponent,
    ListCompanyDeletedFoldersComponent,
    UpdateFolderComponent,
    MoveFolderComponent,
    DeleteFolderComponent,
    CreateDocumentComponent,
    ListFolderDocumentsComponent,
    ListFolderDeletedDocumentsComponent,
    UpdateDocumentComponent,
    MoveDocumentComponent,
    DeleteDocumentComponent,
    GenerateFolderLinkComponent,
    GenerateDocumentLinkComponent,
    ListFolderLinksComponent,
    ListDocumentLinksComponent,
    DownloadDocumentComponent,
    DownloadFolderComponent,
    LoginComponent,
    RegisterComponent,
    CompanyEmployeesComponent,
    AddUserComponent,
    RecyclingViewComponent,
    RootFolderViewComponent,
    RecyclingFolderViewComponent,
    ArchiveViewComponent,
    ArchiveFolderViewComponent,
    UserListComponent,
    AdminCreateUserComponent,
    AdminCreateCompanyComponent,
    CompanyListComponent,
    FolderTagComponent,
    DocumentTagComponent,
    FolderLinkListComponent,
    DocumentLinkListComponent,
    AddFolderComponent,
    AddDocumentComponent,
    LogoutComponent,
    UserCreateCompanyComponent
  ]
})
export class ViewModule {
}
