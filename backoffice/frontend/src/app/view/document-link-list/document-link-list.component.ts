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
import {LinkableData} from "../../model/LinkableData";
import {LinkableService} from "../../services/Linkable.service";


@Component({
    selector: 'fqc-home',
    templateUrl: './document-link-list.component.html',
    styleUrls: ['./document-link-list.component.less']
})
export class DocumentLinkListComponent {
  // Properties related to companies
  selectedCompanyId: number;
  totalQuota: number;
  remainingQuota: number;
  companyList: CompanyData[];
  showCompanyList: boolean = false;

  // Properties related to folders
  linkableList: LinkableData[] = [];

  // User data and UI state
  loggedInUserData: UserData;
  loggedInUserCompanyData: UserCompanyData;
  companyName: string;
  selectedItem: string;
  selectedTopBarOption: string;

  selectedDocumentId: number;
  interval: number;

  selectedFolderId: number;

  selectedRadioButtonValue: string;

  constructor(
    private readonly companyService: CompanyService,
    private readonly userCompanyService: UserCompanyService,
    private readonly folderService : FolderService,
    private readonly linkableService: LinkableService,
    private readonly authenticationService: AuthenticationService,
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

    this.refreshLinkableList();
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

    private refreshLinkableList(): void {
        this.linkableService
            .listDocumentLinks(this.selectedDocumentId)
            .pipe(first())
            .subscribe((result: LinkableData[]) => {
                this.linkableList = result;

                // Assuming 'publicLinkExpiration' is a property in LinkableData
                this.linkableList.forEach((linkable: LinkableData) => {
                    linkable.publicLinkExpiration = this.formatDate(linkable.publicLinkExpiration);
                });
            });
    }

    private formatDate(isoDate: string): string {
        const date = new Date(isoDate);
        const formattedDate = date.toLocaleString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
        return formattedDate;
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

    onLinkableDelete(linkableId: number): void {
        const confirmDelete = confirm('Are you sure you want to delete this link?');

        if (confirmDelete) {
            this.linkableService
                .deleteLink(linkableId)
                .pipe(first())
                .subscribe(
                    () => {
                        console.log('Link disabled successfully.');

                        this.refreshLinkableList();
                    },
                    (error) => {
                        console.error('Error disabling link:', error);
                      this.refreshLinkableList();
                    }
                );
        }
    }

    onSettings() {
      this.router.navigate(['app', 'User', 'details']).then(() => noop());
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

    onGenerate() {
        const interval: number = +this.interval;

        if (this.selectedRadioButtonValue === 'public') {
            // Logic for public link generation
            this.linkableService
                .generatePublicDocumentLink(interval, this.selectedDocumentId)
                .pipe(first())
                .subscribe(
                    (linkableData: LinkableData) => {
                        this.refreshLinkableList();
                    },
                    (error) => {
                        console.error('Error generating public link:', error);
                    }
                );
        } else if (this.selectedRadioButtonValue === 'company') {
            // Logic for company-specific link generation
            const selectedCompanyId: number = this.selectedCompanyId;
            this.linkableService
                .generateCompanyDocumentLink(interval, this.selectedDocumentId, selectedCompanyId)
                .pipe(first())
                .subscribe(
                    (linkableData: LinkableData) => {
                        this.refreshLinkableList();
                    },
                    (error) => {
                        console.error('Error generating company-specific link:', error);
                    }
                );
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

  onCreateCompanyClick(): void {
    this.router.navigate(['app', 'user-create-company'])
  }

    onLinkableCopy(linkableId: number): void {
        this.linkableService.getLinkableById(linkableId)
            .pipe(first())
            .subscribe(
                (linkable: LinkableData) => {
                    if (linkable) {
                        let linkToCopy: string;

                        if (linkable.linkType === 'public') {
                            linkToCopy = `http://localhost:1212/#/app/download/${linkable.publicLink}`;
                        } else if (linkable.linkType.startsWith('shared with company')) {
                            // Adjust the property and parameter names accordingly
                            linkToCopy = `http://localhost:1212/#/app/download/${this.selectedCompanyId}/${linkable.publicLink}`;
                        } else {
                            console.error('Unsupported link type:', linkable.linkType);
                            return;
                        }

                        this.copyToClipboard(linkToCopy);
                    } else {
                        console.error('Linkable object not found.');
                    }
                },
                (error) => {
                    console.error('Error fetching linkable details:', error);
                }
            );
    }


    private copyToClipboard(text: string): void {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);

        // Create a notification element
        const notification = document.createElement('div');
        notification.textContent = 'Link copied to clipboard!';
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.left = '50%';
        notification.style.transform = 'translateX(-50%)';
        notification.style.padding = '10px';
        notification.style.backgroundColor = 'black';
        notification.style.color = 'white';
        notification.style.borderRadius = '4px';
        notification.style.zIndex = '999';

        // Append the notification to the body
        document.body.appendChild(notification);

        // Set a timeout to remove the notification after 2 seconds (adjust as needed)
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 2000);
    }
}
