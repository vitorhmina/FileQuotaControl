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
import {TagAssociationData} from "../../model/TagAssociationData";

@Component({
    selector: 'fqc-home',
    templateUrl: './document-tag.component.html',
    styleUrls: ['./document-tag.component.less']
})
export class DocumentTagComponent {
  // Properties related to companies
  selectedCompanyId: number;
  totalQuota: number;
  remainingQuota: number;
  companyList: CompanyData[];
  showCompanyList: boolean = false;

  // User data and UI state
  loggedInUserData: UserData;
  loggedInUserCompanyData: UserCompanyData;
  companyName: string;
  selectedItem: string;
  selectedTopBarOption: string;

  selectedDocumentId: number;
  document: DocumentData;
  role: string;

  selectedTagId: number;
  tagList: TagData[] = [];

  label: string;
  color: string;

  selectedFolderId: number;

  constructor(
    private readonly companyService: CompanyService,
    private readonly tagService : TagService,
    private readonly tagAssociationService : TagAssociationService,
    private readonly userCompanyService: UserCompanyService,
    private readonly documentService: DocumentService,
    private readonly authenticationService: AuthenticationService,
    private readonly folderService : FolderService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.refreshCompaniesList();

    this.route.queryParams.subscribe(params => {
      this.selectedCompanyId = +params['companyId'];
      this.selectedDocumentId = +params['documentId'];
      this.selectedItem = params['selectedItem'];
      this.selectedTopBarOption = params['selectedTopBarOption'];
    });

    this.refreshLoggedInUser();
    this.fetchUserRoleInCompany();
    this.refreshTagList();
    this.getRemainingQuota();

    this.documentService.getDocumentById(this.selectedDocumentId )
        .pipe(first())
        .subscribe(
            (document: DocumentData) => {
              this.document = document;
            },
            (error) => {
              console.error('Error fetching user details:', error);
            }
        );
  }

  private refreshCompaniesList(): void {
    this.companyService
      .listUserEnrolledCompanies()
      .pipe(first())
      .subscribe((result: CompanyData[]) => {
        this.companyList = result;
      });
  }

  private refreshTagList(): void {
    this.tagService
        .listCompanyTags(this.selectedCompanyId)
        .pipe(first())
        .subscribe((result: TagData[]) => {
          this.tagList = result;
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

      this.router.navigate(['app', 'root-view'], {
          queryParams: {
              companyId: this.selectedCompanyId,
              selectedItem: this.selectedItem,
              selectedTopBarOption: this.selectedTopBarOption,
          },
      }).then(() => noop());
  }

  onTagSelected(selectedTagId: number) {
    this.selectedTagId = selectedTagId;
  }

  onAddTag(): void {
    const tagIdNumber: number = +this.selectedTagId;

    // Ensure that this.selectedUserId is set appropriately before calling the service
    this.tagAssociationService.assignDocumentTag(tagIdNumber, this.selectedDocumentId)
        .pipe(first())
        .subscribe((result: TagAssociationData) => {
          if (result) {
            this.router.navigate(['app', 'root-view'], {
              queryParams: {
                companyId: this.selectedCompanyId,
                selectedItem: this.selectedItem,
                selectedTopBarOption: this.selectedTopBarOption,
              },
            }).then(() => noop());
          }
        });
  }

  deleteTag(tagId: number): void {
    this.tagService
        .deleteTag(tagId)
        .pipe(first())
        .subscribe(() => {
              this.refreshTagList();

            },
            (error) => {
              console.error('Error deleting tag:', error);
            });
  }

  onButtonClick(): void {
    if (!this.label || !this.color ) {
      // Show an error message to the user, indicating that all fields must be filled
      alert('All fields must be filled');
    } else {
      label: this.label;
      color: this.color;

      this.tagService
          .createTag(this.label, this.color, this.selectedCompanyId)
          .pipe(first())
          .subscribe((result: TagData) => {
            if (result) {
              this.refreshTagList();
            }
          });
    }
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

  onCreateCompanyClick(): void {
    this.router.navigate(['app', 'user-create-company'])
  }
}
