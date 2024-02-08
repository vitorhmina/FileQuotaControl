import {Route, RouterModule, Routes} from '@angular/router';
import {NgModule} from '@angular/core';
import {HomeComponent} from './view/home/home.component';

import {CreateUserTypeComponent} from './view/api-index/create-user-type/create-user-type.component';
import {ListUserTypesComponent} from './view/api-index/list-user-types/list-user-types.component';

import {CreateUserComponent} from './view/api-index/create-user/create-user.component';
import {ListUsersComponent} from './view/api-index/list-users/list-users.component';
import {RegisterUserComponent} from "./view/api-index/register-user/register-user.component";

import {RegisterCompanyComponent} from './view/api-index/register-company/register-company.component';
import {ListCompaniesComponent} from './view/api-index/list-companies/list-companies.component';
import {ListOwnedCompaniesComponent} from './view/api-index/list-owned-companies/list-owned-companies.component';
import {ListUserEnrolledCompaniesComponent} from './view/api-index/list-user-enrolled-companies/list-user-enrolled-companies.component';

import {CreateTagComponent} from './view/api-index/create-tag/create-tag.component';
import {ListTagsComponent} from './view/api-index/list-tags/list-tags.component';
import {ListCompanyTagsComponent} from './view/api-index/list-company-tags/list-company-tags.component';
import {ListFolderTagsComponent} from './view/api-index/list-folder-tags/list-folder-tags.component';
import {ListDocumentTagsComponent} from './view/api-index/list-document-tags/list-document-tags.component';

import {CreateFolderComponent} from './view/api-index/create-folder/create-folder.component';
import {ListCompanyFoldersComponent} from "./view/api-index/list-company-folders/list-company-folders.component";

import {CreateDocumentComponent} from './view/api-index/create-document/create-document.component';
import {ListFolderDocumentsComponent} from "./view/api-index/list-folder-documents/list-folder-documents.component";
import {ListFolderDeletedDocumentsComponent} from "./view/api-index/list-folder-deleted-documents/list-folder-deleted-documents.component";

import {GenerateFolderLinkComponent} from "./view/api-index/generate-folder-link/generate-folder-link.component";
import {GenerateDocumentLinkComponent} from "./view/api-index/generate-document-link/generate-document-link.component";

import {CommonComponent} from './components/common/common.component';
import {LoginComponent} from './view/login/login.component';
import {LogoutComponent} from './view/logout/logout.component';
import {AuthenticationGuard} from './guards/authentication.guard';
import {ApiIndexPageComponent} from "./view/api-index/api-index-page/api-index-page.component";
import {ListFolderLinksComponent} from "./view/api-index/list-folder-links/list-folder-links.component";
import {ListDocumentLinksComponent} from "./view/api-index/list-document-links/list-document-links.component";
import {CreateUserCompanyComponent} from "./view/api-index/create-user-company/create-user-company.component";
import {ListCompanyEmployeesComponent} from './view/api-index/list-company-employees/list-company-employees.component';
import {ListUserRolesComponent} from "./view/api-index/list-user-roles/list-user-roles.component";
import {AssignFolderTagComponent} from "./view/api-index/assign-folder-tag/assign-folder-tag.component";
import {AssignDocumentTagComponent} from "./view/api-index/assign-document-tag/assign-document-tag.component";
import {DeleteDocumentComponent} from "./view/api-index/delete-document/delete-document.component";
import {DeleteFolderComponent} from "./view/api-index/delete-folder/delete-folder.component";
import {ListCompanyDeletedFoldersComponent} from "./view/api-index/list-company-deleted-folders/list-company-deleted-folders.component";
import {UpdateFolderComponent} from "./view/api-index/update-folder/update-folder.component";
import {MoveFolderComponent} from "./view/api-index/move-folder/move-folder.component";
import {MoveDocumentComponent} from "./view/api-index/move-document/move-document.component";
import {UpdateDocumentComponent} from "./view/api-index/update-document/update-document.component";
import {DeleteTagComponent} from "./view/api-index/delete-tag/delete-tag.component";
import {UpdateTagComponent} from "./view/api-index/update-tag/update-tag.component";
import {UpdateUserTypeComponent} from "./view/api-index/update-user-type/update-user-type.component";
import {DeleteUserTypeComponent} from "./view/api-index/delete-user-type/delete-user-type.component";
import {UnassignDocumentTagComponent} from "./view/api-index/unassign-document-tag/unassign-document-tag.component";
import {UnassignFolderTagComponent} from "./view/api-index/unassign-folder-tag/unassign-folder-tag.component";
import {UpdateUserCompanyComponent} from "./view/api-index/update-user-company/update-user-company.component";
import {DeleteUserCompanyComponent} from "./view/api-index/delete-user-company/delete-user-company.component";
import {DeleteUserComponent} from "./view/api-index/delete-user/delete-user.component";
import {UpdateUserComponent} from "./view/api-index/update-user/update-user.component";
import {CreateCompanyComponent} from "./view/api-index/create-company/create-company.component";
import {UpdateCompanyComponent} from "./view/api-index/update-company/update-company.component";
import {DeleteCompanyComponent} from "./view/api-index/delete-company/delete-company.component";
import {DownloadDocumentComponent} from "./view/api-index/download-document/download-document.component";
import {DownloadFolderComponent} from "./view/api-index/download-folder/download-folder.component";
import {RootViewComponent} from "./view/root-view/root-view.component";
import {CompanyDetailsComponent} from "./view/company-details/company-details.component";
import {UserDetailsComponent} from "./view/user-details/user-details.component";
import {RegisterComponent} from "./view/register/register.component";
import {CompanyEmployeesComponent} from "./view/company-employees/company-employees.component";
import {AddUserComponent} from "./view/add-user/add-user.component";
import {RecyclingViewComponent} from "./view/recycling-view/recycling-view.component";
import {RootFolderViewComponent} from "./view/root-folder-view/root-folder-view.component";
import {RecyclingFolderViewComponent} from "./view/recycling-folder-view/recycling-folder-view.component";
import {ArchiveFolderViewComponent} from "./view/archive-folder-view/archive-folder-view.component";
import {ArchiveViewComponent} from "./view/archive-view/archive-view.component";
import {UserListComponent} from "./view/user-list/user-list.component";
import {AdminCreateUserComponent} from "./view/admin-create-user/admin-create-user.component";
import {CompanyListComponent} from "./view/company-list/company-list.component";
import {AdminCreateCompanyComponent} from "./view/admin-create-company/admin-create-company.component";
import {FolderTagComponent} from "./view/folder-tag/folder-tag.component";
import {DocumentTagComponent} from "./view/document-tag/document-tag.component";
import {FolderLinkListComponent} from "./view/folder-link-list/folder-link-list.component";
import {DocumentLinkListComponent} from "./view/document-link-list/document-link-list.component";
import {AddFolderComponent} from "./view/add-folder/add-folder.component";
import {AddDocumentComponent} from "./view/add-document/add-document.component";
import { UserCreateCompanyComponent } from "./view/user-create-company/user-create-company.component";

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
    component: ApiIndexPageComponent
  },
  {
    path: 'root-view',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: RootViewComponent
  },
  {
    path: 'User/details',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: UserDetailsComponent
  },
  {
    path: 'Company/details',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: CompanyDetailsComponent
  },
  {
    path: 'UserType/create',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: CreateUserTypeComponent
  },
  {
    path: 'UserType/list',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListUserTypesComponent
  },
  {
    path: 'UserType/update',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: UpdateUserTypeComponent
  },
  {
    path: 'UserType/delete',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: DeleteUserTypeComponent
  },
  {
    path: 'User/create',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: CreateUserComponent
  },
  {
    path: 'User/register',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: RegisterUserComponent
  },
  {
    path: 'User/list',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListUsersComponent
  },
  {
    path: 'User/update',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: UpdateUserComponent
  },
  {
    path: 'User/delete',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: DeleteUserComponent
  },
  {
    path: 'Company/register',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: RegisterCompanyComponent
  },
  {
    path: 'Company/create',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: CreateCompanyComponent
  },
  {
    path: 'Company/listAll',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListCompaniesComponent
  },
  {
    path: 'Company/listOwned',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListOwnedCompaniesComponent
  },
  {
    path: 'Company/list',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListUserEnrolledCompaniesComponent
  },
  {
    path: 'Company/update',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: UpdateCompanyComponent
  },
  {
    path: 'Company/delete',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: DeleteCompanyComponent
  },
  {
    path: 'UserCompany/create',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: CreateUserCompanyComponent
  },
  {
    path: 'UserCompany/list',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListCompanyEmployeesComponent
  },
  {
    path: 'UserCompany/listUserRoles',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListUserRolesComponent
  },
  {
    path: 'UserCompany/update',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: UpdateUserCompanyComponent
  },
  {
    path: 'UserCompany/delete',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: DeleteUserCompanyComponent
  },
  {
    path: 'Tag/create',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: CreateTagComponent
  },
  {
    path: 'Tag/listAll',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListTagsComponent
  },
  {
    path: 'Tag/listCompanyTags',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListCompanyTagsComponent
  },
  {
    path: 'Tag/listFolderTags',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListFolderTagsComponent
  },
  {
    path: 'Tag/listDocumentTags',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListDocumentTagsComponent
  },
  {
    path: 'Tag/update',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: UpdateTagComponent
  },
  {
    path: 'Tag/delete',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: DeleteTagComponent
  },
  {
    path: 'TagAssociation/assignFolderTag',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: AssignFolderTagComponent
  },
  {
    path: 'TagAssociation/assignDocumentTag',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: AssignDocumentTagComponent
  },
  {
    path: 'TagAssociation/unassignFolderTag',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: UnassignFolderTagComponent
  },
  {
    path: 'TagAssociation/unassignDocumentTag',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: UnassignDocumentTagComponent
  },
  {
    path: 'Folder/create',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: CreateFolderComponent
  },
  {
    path: 'Folder/listCompanyFolders',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListCompanyFoldersComponent
  },
  {
    path: 'Folder/listCompanyDeletedFolders',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListCompanyDeletedFoldersComponent
  },
  {
    path: 'Folder/update',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: UpdateFolderComponent
  },
  {
    path: 'Folder/move',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: MoveFolderComponent
  },
  {
    path: 'Folder/delete',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: DeleteFolderComponent
  },
  {
    path: 'Document/create',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: CreateDocumentComponent
  },
  {
    path: 'Document/listFolderDocuments',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListFolderDocumentsComponent
  },
  {
    path: 'Document/listFolderDeletedDocuments',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListFolderDeletedDocumentsComponent
  },
  {
    path: 'Document/update',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: UpdateDocumentComponent
  },
  {
    path: 'Document/move',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: MoveDocumentComponent
  },
  {
    path: 'Document/delete',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: DeleteDocumentComponent
  },
  {
    path: 'Linkable/folderLink',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: GenerateFolderLinkComponent
  },
  {
    path: 'Linkable/documentLink',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: GenerateDocumentLinkComponent
  },
  {
    path: 'Linkable/listFolderLinks',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListFolderLinksComponent
  },
  {
    path: 'Linkable/listDocumentLinks',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ListDocumentLinksComponent
  },
  {
    path: 'Linkable/download',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: DownloadDocumentComponent
  },
  {
    path: 'Linkable/downloadFolder',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: DownloadFolderComponent
  },
  {
    path: 'Company/employees',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: CompanyEmployeesComponent
  },
  {
    path: 'User/add',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: AddUserComponent
  },
  {
    path: 'user-list',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: UserListComponent
  },
  {
    path: 'recycling-view',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: RecyclingViewComponent
  },
  {
    path: 'archive-view',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ArchiveViewComponent
  },
  {
    path: 'root-folder-view',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: RootFolderViewComponent
  },
  {
    path: 'recycling-folder-view',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: RecyclingFolderViewComponent
  },
  {
    path: 'archive-folder-view',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: ArchiveFolderViewComponent
  },
  {
    path: 'admin-create-user',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: AdminCreateUserComponent
  },
  {
    path: 'admin-create-company',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: AdminCreateCompanyComponent
  },
  {
    path: 'folder-tag',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: FolderTagComponent
  },
  {
    path: 'document-tag',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: DocumentTagComponent
  },
  {
    path: 'folder-link-list',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: FolderLinkListComponent
  },
  {
    path: 'document-link-list',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: DocumentLinkListComponent
  },
  {
    path: 'company-list',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: CompanyListComponent
  },
  {
    path: 'user-create-company',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: UserCreateCompanyComponent
  },
  {
    path: 'add-folder',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: AddFolderComponent
  },
  {
    path: 'add-document',
    canActivate: [AuthenticationGuard],
    data: {permissions: {only: []}},
    component: AddDocumentComponent
  },
];

export const routes: Routes = [
  {path: 'login', component: LoginComponent},
  {path: 'register', component: RegisterComponent},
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
