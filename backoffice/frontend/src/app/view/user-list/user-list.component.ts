import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {first, noop} from 'rxjs';
import { CompanyData } from '../../model/CompanyData';
import { UserData } from '../../model/UserData';
import { FolderData } from '../../model/FolderData';
import { TagData } from '../../model/TagData';
import { DocumentData } from '../../model/DocumentData';
import { CompanyService } from '../../services/Company.service';
import { FolderService } from '../../services/Folder.service';
import { DocumentService } from '../../services/Document.service';
import { TagService } from '../../services/Tag.service';
import { TagAssociationService } from '../../services/TagAssociation.service';
import { AuthenticationService } from '../../services/authentication.service';
import {UserCompanyData} from "../../model/UserCompanyData";
import {UserCompanyService} from "../../services/UserCompany.service";
import {UserService} from "../../services/User.service";


@Component({
    selector: 'fqc-home',
    templateUrl: './user-list.component.html',
    styleUrls: ['./user-list.component.less']
})
export class UserListComponent {
  // Properties related to companies
  selectedCompanyId: number;
  totalQuota: number;
  remainingQuota: number;
  companyList: CompanyData[];
  showCompanyList: boolean = false;

  // Properties related to folders
  selectedUserId: number;
  userList: UserData[] = [];

  // User data and UI state
  loggedInUserData: UserData;
  loggedInUserCompanyData: UserCompanyData;
  companyName: string;
  selectedItem: string;
  selectedTopBarOption: string;

  // Edit mode properties
  editMode: boolean = false;
  editModeUser: UserData;
  editedUsername: string;
  editedFirstName: string;
  editedLastName: string;
  editedEmail: string;
  selectedFolderId: number;


    constructor(
    private readonly companyService: CompanyService,
    private readonly userCompanyService: UserCompanyService,
    private readonly userService: UserService,
    private readonly authenticationService: AuthenticationService,
    private readonly router: Router,
    private readonly folderService : FolderService,
    private readonly route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.refreshCompaniesList();

    this.selectedItem = 'ManagerOption';

    this.refreshUserList();
    this.refreshLoggedInUser();
    if (this.selectedCompanyId) {
      this.fetchUserRoleInCompany();
    }
  }

  private refreshCompaniesList(): void {
    this.companyService
        .listUserEnrolledCompanies()
        .pipe(first())
        .subscribe((result: CompanyData[]) => {
            this.companyList = result;
    });
  }

  onCreateCompanyClick(): void {
    this.router.navigate(['app', 'user-create-company'])
  }

    private refreshLoggedInUser(): void {
        this.loggedInUserData = this.authenticationService.getUserData();
    }

    private fetchUserRoleInCompany(): void {
        this.userCompanyService
            .getUserRoleInCompany(this.loggedInUserData.userId, this.selectedCompanyId)
            .pipe(first())
            .subscribe(
                (userCompanyData: UserCompanyData) => {
                    this.loggedInUserCompanyData = userCompanyData;
                },
                (error) => {
                    console.error('Error fetching user role:', error);
                }
            );

      this.companyService
        .getCompanyById(this.selectedCompanyId)
        .pipe(first())
        .subscribe(
          (companyData: CompanyData) => {
            this.companyName = companyData.title;
          },
          (error) => {
            console.error('Error fetching user role:', error);
          }
        );

    }

    toggleCompanyList(): void {
        this.showCompanyList = !this.showCompanyList;
    }

    onItemSelected(item: string): void {
        this.selectedItem = item;

        switch (item) {
            case 'Overview':
                if (this.selectedCompanyId) {
                    this.router.navigate(['app', 'root-view'], {
                        queryParams: {
                            companyId: this.selectedCompanyId,
                            selectedItem: this.selectedItem,
                            selectedTopBarOption: this.selectedTopBarOption,
                        },
                    }).then(() => noop());
                } else {
                    alert('Please select a company before navigating to Overview.');
                }
                break;
            case 'Recycling':
                if (this.selectedCompanyId) {
                    this.router.navigate(['app', 'recycling-view'], {
                        queryParams: {
                            companyId: this.selectedCompanyId,
                            selectedItem: this.selectedItem,
                            selectedTopBarOption: this.selectedTopBarOption,
                        },
                    }).then(() => noop());
                } else {
                    alert('Please select a company before navigating to Recycling.');
                }
                break;
            case 'Archive':
                if (this.selectedCompanyId) {
                    this.router.navigate(['app', 'archive-view'], {
                        queryParams: {
                            companyId: this.selectedCompanyId,
                            selectedItem: this.selectedItem,
                            selectedTopBarOption: this.selectedTopBarOption,
                        },
                    }).then(() => noop());
                } else {
                    alert('Please select a company before navigating to Archive.');
                }
                break;
            case 'AdminOption':
                    this.router.navigate(['app', 'company-list'], {
                        queryParams: {
                            companyId: this.selectedCompanyId,
                            selectedItem: this.selectedItem,
                            selectedTopBarOption: this.selectedTopBarOption,
                        },
                    }).then(() => noop());
                break;
            case 'ManagerOption':
                    this.router.navigate(['app', 'user-list'], {
                        queryParams: {
                            companyId: this.selectedCompanyId,
                            selectedItem: this.selectedItem,
                            selectedTopBarOption: this.selectedTopBarOption,
                        },
                    }).then(() => noop());
                break;
            default:
                break;
        }
    }

    onTopBarItemSelected(item: string): void {
        this.selectedTopBarOption = item;

      switch (item) {
        case 'Documents':
            this.router.navigate(['app', 'root-view'], {
                queryParams: {
                    companyId: this.selectedCompanyId,
                    selectedItem: this.selectedItem,
                    selectedTopBarOption: this.selectedTopBarOption,
                },
            }).then(() => noop());
            break;
        case 'Company':
          if (this.selectedCompanyId) {
            this.router.navigate(['app', 'Company', 'details'], {
              queryParams: {
                companyId: this.selectedCompanyId,
                selectedItem: this.selectedItem,
                selectedTopBarOption: this.selectedTopBarOption,
              },
            }).then(() => noop());
          } else {
            alert('Please select a company before navigating to Company details.');
          }
          break;
        case 'Teams':
          if (this.selectedCompanyId) {
            this.router.navigate(['app', 'Company', 'employees'], {
              queryParams: {
                companyId: this.selectedCompanyId,
                selectedItem: this.selectedItem,
                selectedTopBarOption: this.selectedTopBarOption,
              },
            }).then(() => noop());
          } else {
            alert('Please select a company before navigating to Teams.');
          }
          break;
        case 'Support':
            this.router.navigate(['app', 'api-index']).then(() => noop());
            break;
        case 'Logout':
              this.router.navigate(['logout']).then(() => noop());
              break;
        default:
          break;
      }
    }

    onCompanySelect(selectedCompanyId: number) {
        this.selectedCompanyId = selectedCompanyId;
        this.selectedTopBarOption = 'Documents';
        this.selectedItem = 'Overview';

        this.router.navigate(['app', 'root-view'], {
            queryParams: {
                companyId: this.selectedCompanyId,
                selectedItem: this.selectedItem,
                selectedTopBarOption: this.selectedTopBarOption,
            },
        }).then(() => noop());
    }

    private refreshUserList(): void {
        this.userService
            .listUsers()
            .pipe(first())
            .subscribe((result: UserData[]) => {
                this.userList = result;
            });
        console.log(this.userList)
    }

    onUserDisable(userId: number): void {
        const confirmDelete = confirm('Are you sure you want to disable this user?');

        if (confirmDelete) {
            this.userService
                .deleteUser(userId)
                .pipe(first())
                .subscribe(
                    () => {
                        console.log('User disabled successfully.');

                        this.refreshUserList();
                    },
                    (error) => {
                        console.error('Error disabling user:', error);
                    }
                );
        }
    }

    enableEditModeUser(user: UserData): void {
        this.editModeUser = user;
        this.editedUsername = user.username;
        this.editedFirstName = user.firstName;
        this.editedLastName = user.lastName;
        this.editedEmail = user.email;
        this.editMode = true;
    }

    disableEditModeUser(): void {
        this.editModeUser = null;
        this.editMode = false;
    }


    onUserEditConfirm(userId: number): void {
        this.userService.updateUserAdmin(userId, this.editedUsername ,this.editedFirstName ,this.editedLastName ,this.editedEmail)
            .pipe(first())
            .subscribe(
                (result: UserData) => {
                    this.refreshUserList();
                },
                (error) => {
                    console.error('Error updating user:', error);
                }
            );

        // Disable edit mode after confirming
        this.disableEditModeUser();
    }

    onUserEditCancel(): void {
        this.disableEditModeUser();
    }

    onSettings() {
      this.router.navigate(['app', 'User', 'details']).then(() => noop());
    }

    onAddUser() {
        this.router.navigate(['app', 'admin-create-user'], {
            queryParams: {
                companyId: this.selectedCompanyId,
                selectedItem: this.selectedItem,
                selectedTopBarOption: this.selectedTopBarOption,
            },
        }).then(() => noop());
    }


}
