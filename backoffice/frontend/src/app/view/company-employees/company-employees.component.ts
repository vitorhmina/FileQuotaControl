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


@Component({
    selector: 'fqc-home',
    templateUrl: './company-employees.component.html',
    styleUrls: ['./company-employees.component.less']
})
export class CompanyEmployeesComponent {
  // Properties related to companies
  selectedCompanyId: number;
  totalQuota: number;
  remainingQuota: number;
  companyList: CompanyData[];
  showCompanyList: boolean = false;

  // Properties related to folders
  selectedFolderId: number;
  userCompanyList: UserCompanyData[] = [];

  // User data and UI state
  loggedInUserData: UserData;
  loggedInUserCompanyData: UserCompanyData;
  companyName: string;
  selectedItem: string;
  selectedTopBarOption: string;

    // Edit mode properties
    editMode: boolean = false;
    editModeUserCompany: UserCompanyData;
    editedRole: string;

  constructor(
    private readonly companyService: CompanyService,
    private readonly userCompanyService: UserCompanyService,
    private readonly folderService : FolderService,
    private readonly authenticationService: AuthenticationService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.refreshCompaniesList();

    this.route.queryParams.subscribe(params => {
        this.selectedCompanyId = +params['companyId'];
        this.selectedItem = params['selectedItem'];
        this.selectedTopBarOption = params['selectedTopBarOption'];
    });

    this.refreshCompanyEmployees();
    this.refreshLoggedInUser();
    if (this.selectedCompanyId) {
      this.fetchUserRoleInCompany();
    }

    this.getRemainingQuota();
  }

  private refreshCompaniesList(): void {
    this.companyService
        .listUserEnrolledCompanies()
        .pipe(first())
        .subscribe((result: CompanyData[]) => {
            this.companyList = result;
    });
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

  getRemainingQuota(): void {
    this.companyService.getTotalQuota(this.selectedCompanyId).subscribe(
      (totalResponse) => {
        if ('quota' in totalResponse) {
          // @ts-ignore
          const totalQuota: number = totalResponse.quota;
          this.totalQuota = totalQuota;

          this.companyService.calculateRemainingQuota(this.selectedCompanyId).subscribe(
            (remainingResponse) => {
              if ('remainingQuota' in remainingResponse) {
                const remainingQuota: number = remainingResponse.remainingQuota;

                if (typeof totalQuota === 'number' && typeof remainingQuota === 'number') {
                  this.remainingQuota = totalQuota - remainingQuota;

                } else {
                  console.error('Invalid quota or remainingQuota type:', totalQuota, remainingQuota);
                }
              } else {
                console.error('QUOTA NOT FOUND:', remainingResponse);
              }
            },
            (remainingError) => {
              console.error('Error searching for remaining quota:', remainingError);
            }
          );
        } else {
          console.error('QUOTA NOT FOUND:', totalResponse);
        }
      },
      (totalError) => {
        console.error('Error searching for total quota:', totalError);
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

    private refreshCompanyEmployees(): void {
        this.userCompanyService
            .listUsersInCompany(this.selectedCompanyId)
            .pipe(first())
            .subscribe((result: UserCompanyData[]) => {
                this.userCompanyList = result;
            });
    }

    onUserCompanyDelete(userCompanyId: number): void {
        const confirmDelete = confirm('Are you sure you want to remove this employee?');

        if (confirmDelete) {
            this.userCompanyService
                .deleteUserCompany(userCompanyId)
                .pipe(first())
                .subscribe(
                    () => {
                        console.log('Employee removed successfully.');

                        this.refreshCompanyEmployees();
                    },
                    (error) => {
                        console.error('Error removing employee:', error);
                    }
                );
        }
    }

    enableEditModeUserCompany(userCompany: UserCompanyData): void {
        this.editModeUserCompany = userCompany;
        this.editedRole = userCompany.role;
        this.editMode = true;
    }

    disableEditModeUserCompany(): void {
        this.editModeUserCompany = null;
        this.editMode = false;
    }


    onUserCompanyEditConfirm(userCompanyId: number): void {
        this.userCompanyService.updateUserCompany(userCompanyId, this.editedRole)
            .pipe(first())
            .subscribe(
                (result: UserCompanyData) => {
                    this.refreshCompanyEmployees();
                },
                (error) => {
                    console.error('Error updating employee role:', error);
                }
            );

        // Disable edit mode after confirming
        this.disableEditModeUserCompany();
    }

    onUserCompanyEditCancel(): void {
        // Handle cancel logic here
        // For example, you can reset the name input or perform any other actions needed

        // Disable edit mode after canceling
        this.disableEditModeUserCompany();
    }

    onSettings() {
      this.router.navigate(['app', 'User', 'details']).then(() => noop());
    }

    onAddUser() {
        this.router.navigate(['app', 'User', 'add'], {
            queryParams: {
                companyId: this.selectedCompanyId,
                selectedItem: this.selectedItem,
                selectedTopBarOption: this.selectedTopBarOption,
            },
        }).then(() => noop());
    }

    onDocumentAdd(): void {
        this.folderService.getRootFolderById(this.selectedCompanyId)
            .pipe(first())
            .subscribe(
                (folder: FolderData) => {
                    this.selectedFolderId = folder.folderId;

                    // Now that you have the selectedFolderId, navigate to the 'add-document' route
                    this.router.navigate(['app', 'add-document'], {
                        queryParams: {
                            companyId: this.selectedCompanyId,
                            folderId: this.selectedFolderId,
                            selectedItem: this.selectedItem,
                            selectedTopBarOption: this.selectedTopBarOption,
                        },
                    }).then(() => noop());
                },
                (error) => {
                    console.error('Error fetching user details:', error);
                }
            );
    }

  onCreateCompanyClick(): void {
    this.router.navigate(['app', 'user-create-company'])
  }
}
