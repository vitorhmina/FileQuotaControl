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
    templateUrl: './root-folder-view.component.html',
    styleUrls: ['./root-folder-view.component.less']
})
export class RootFolderViewComponent {
  // Properties related to companies
  selectedCompanyId: number;
  totalQuota: number;
  remainingQuota: number;
  companyList: CompanyData[];
  showCompanyList: boolean = false;

  // Properties related to folders
  selectedFolderId: number;
  folderList: FolderData[] = [];
  folderTagsMap: { [key: number]: TagData[] } = {};

  // Properties related to documents
  selectedDocumentId: number;
  documentList: DocumentData[] = [];
  documentTagsMap: { [key: number]: TagData[] } = {};

  // User data and UI state
  loggedInUserData: UserData;
  loggedInUserCompanyData: UserCompanyData;
  companyName: string;
  selectedItem: string;
  selectedTopBarOption: string;

  // Edit mode properties
  editMode: boolean = false;
  editModeFolder: FolderData;
  editModeFolderName: string;
  editModeDocument: DocumentData;
  editModeDocumentName: string;

  constructor(
    private readonly companyService: CompanyService,
    private readonly userCompanyService: UserCompanyService,
    private readonly folderService: FolderService,
    private readonly documentService: DocumentService,
    private readonly tagService: TagService,
    private readonly tagAssociationService: TagAssociationService,
    private readonly authenticationService: AuthenticationService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.refreshCompaniesList();

    this.route.queryParams.subscribe(params => {
        this.selectedCompanyId = +params['companyId'];
        this.selectedFolderId = +params['folderId'];
        this.selectedItem = params['selectedItem'];
        this.selectedTopBarOption = params['selectedTopBarOption'];
        this.refreshFoldersAndTags();
        this.refreshLoggedInUser();
        if (this.selectedCompanyId) {
            this.fetchUserRoleInCompany();
        }
      this.getRemainingQuota();
    });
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
                    alert('Please select a company before navigating to Documents.');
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
          if (this.selectedCompanyId) {
            this.refreshFoldersAndTags();
          } else {
            alert('Please select a company before navigating to Documents.');
          }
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
        this.folderList = [];
        this.folderTagsMap = {};
        this.documentList = [];
        this.documentTagsMap = [];

        this.selectedCompanyId = selectedCompanyId;
        this.selectedItem = 'Overview';
        this.selectedTopBarOption = 'Documents';

        this.getRemainingQuota();

        this.fetchUserRoleInCompany();

        // Refresh folders and tags when the company is selected
        this.refreshFoldersAndTags();
    }

  private refreshFoldersAndTags(): void {
    if (this.selectedCompanyId) {
      // Fetch folders inside the root folder
      this.folderService
        .listFoldersInsideFolder(this.selectedFolderId)
        .pipe(first())
        .subscribe((foldersResult: FolderData[]) => {
          this.folderList = foldersResult;

          // Check if there are folders
          if (this.folderList && this.folderList.length > 0) {
            // Iterate through each folder
            this.folderList.forEach(folder => {
              // Fetch tags for the current folder
              this.tagService
                .listFolderTags(folder.folderId)
                .pipe(first())
                .subscribe((folderTags: TagData[]) => {
                  // Assign the tags to the folder in the map
                  this.folderTagsMap[folder.folderId] = folderTags;

                  folder.creationDate = new Date(folder.creationDate).toLocaleDateString();
                });
            });
          }

          // Fetch documents outside the folder loop
          this.documentService
            .listFolderDocuments(this.selectedFolderId)
            .pipe(first())
            .subscribe((documentsResult: DocumentData[]) => {
              this.documentList = documentsResult;

              // Check if there are documents
              if (this.documentList && this.documentList.length > 0) {
                // Iterate through each document
                this.documentList.forEach(document => {
                  // Fetch tags for the current document
                  this.tagService
                    .listDocumentTags(document.documentId)
                    .pipe(first())
                    .subscribe((documentTags: TagData[]) => {
                      // Assign the tags to the document in the map
                      this.documentTagsMap[document.documentId] = documentTags;

                      document.creationDate = new Date(document.creationDate).toLocaleDateString();
                    });
                });
              }
            });
        });
    } else {
      this.folderList = [];
      this.folderTagsMap = {};
      this.documentList = [];
      this.documentTagsMap = {};
    }
  }

  onFolderClick(folderId: number): void {
        this.router.navigate(['app', 'root-folder-view'], {
            queryParams: {
                companyId: this.selectedCompanyId,
                folderId: folderId,
                selectedItem: this.selectedItem,
                selectedTopBarOption: this.selectedTopBarOption,
            },
        }).then(() => noop());
    }

  onCreateCompanyClick(): void {
    this.router.navigate(['app', 'user-create-company'])
  }

    onFolderDelete(folderId: number): void {
        // Confirm deletion with the user (you can use a modal or a confirmation dialog)
        const confirmDelete = confirm('Are you sure you want to delete this folder?');

        if (confirmDelete) {
            // Call the folder deletion service method
            this.folderService
                .deleteFolder(folderId)
                .pipe(first())
                .subscribe(
                    () => {
                        // Optionally, you can perform any additional actions after successful deletion
                        console.log('Folder deleted successfully.');

                        // Refresh folders and tags after deletion
                        this.refreshFoldersAndTags();
                    },
                    (error) => {
                        // Handle error (show a message, log it, etc.)
                        console.error('Error deleting folder:', error);
                    }
                );
        }
    }

    enableEditMode(folder: FolderData): void {
        // Disable document edit mode if it's currently enabled
        this.disableEditModeDocument();

        this.editModeFolder = folder;
        this.editModeFolderName = folder.name;
        this.editMode = true;
    }

    disableEditMode(): void {
        this.editModeFolder = null;
        this.editModeDocument = null;
        this.editMode = false;
    }

    onFolderEditConfirm(folderId: number): void {
        this.folderService.updateFolderName(folderId, this.editModeFolderName)
            .pipe(first())
            .subscribe(
                (result: FolderData) => {
                    // Refresh folders and tags after the update is successful
                    this.refreshFoldersAndTags();

                    // Optionally, you can perform any additional actions after successful update
                },
                (error) => {
                    // Handle error (show a message, log it, etc.)
                    console.error('Error updating folder name:', error);
                }
            );

        // Disable edit mode after confirming
        this.disableEditMode();
    }

    onFolderEditCancel(): void {
        // Handle cancel logic here
        // For example, you can reset the name input or perform any other actions needed

        // Disable edit mode after canceling
        this.disableEditMode();
    }

    enableEditModeDocument(document: DocumentData): void {
        // Disable folder edit mode if it's currently enabled
        this.disableEditMode();

        this.editModeDocument = document;
        this.editModeDocumentName = document.name;
        this.editMode = true;
    }

    onDocumentEditConfirm(documentId: number): void {
        this.documentService.updateDocument(documentId, this.editModeDocumentName, null)
            .pipe(first())
            .subscribe(
                (result: DocumentData) => {
                    this.refreshFoldersAndTags();
                },
                (error) => {
                    console.error('Error updating document name:', error);
                }
            );
        this.disableEditMode();
    }

    onDocumentEditCancel(): void {
        this.disableEditMode();
    }

    onDocumentDelete(documentId: number): void {
        // Confirm deletion with the user (you can use a modal or a confirmation dialog)
        const confirmDelete = confirm('Are you sure you want to delete this document?');

        if (confirmDelete) {
            // Call the document deletion service method
            this.documentService
                .deleteDocument(documentId)
                .pipe(first())
                .subscribe(
                    () => {
                        // Optionally, you can perform any additional actions after successful deletion
                        console.log('Document deleted successfully.');

                        this.refreshFoldersAndTags();
                    },
                    (error) => {
                        // Handle error (show a message, log it, etc.)
                        console.error('Error deleting document:', error);
                    }
                );
        }
    }

    // Method to disable document edit mode
    disableEditModeDocument(): void {
        this.editModeDocument = null;
        this.editModeDocumentName = null;
    }

    removeFolderTag(tagId: number, folderId: number): void {
        this.tagAssociationService
            .unassignTagFromFolder(tagId, folderId)
            .pipe(first())
            .subscribe(() => {
                    // Optionally, you can perform additional actions after successful removal
                    console.log(`Tag with ID ${tagId} removed from folder with ID ${folderId}.`);

                    // Refresh the folder tags after removal
                    this.refreshFolderTags(folderId);
                },
                (error) => {
                    // Handle error (show a message, log it, etc.)
                    console.error('Error removing tag from folder:', error);
                });
    }

    refreshFolderTags(folderId: number): void {
        // Fetch tags for the current folder
        this.tagService
            .listFolderTags(folderId)
            .pipe(first())
            .subscribe((folderTags: TagData[]) => {
                // Update the tags in the folderTagsMap
                this.folderTagsMap[folderId] = folderTags;
            });
    }

    removeDocumentTag(tagId: number, documentId: number): void {
        this.tagAssociationService
            .unassignTagFromDocument(tagId, documentId)
            .pipe(first())
            .subscribe(() => {
                    // Optionally, you can perform additional actions after successful removal
                    console.log(`Tag with ID ${tagId} removed from document with ID ${documentId}.`);

                    // Refresh the document tags after removal
                    this.refreshDocumentTags(documentId);
                },
                (error) => {
                    // Handle error (show a message, log it, etc.)
                    console.error('Error removing tag from document:', error);
                });
    }

    refreshDocumentTags(documentId: number): void {
        // Fetch tags for the current document
        this.tagService
            .listDocumentTags(documentId)
            .pipe(first())
            .subscribe((documentTags: TagData[]) => {
                // Update the tags in the documentTagsMap
                this.documentTagsMap[documentId] = documentTags;
            });
    }

    onSettings() {
      this.router.navigate(['app', 'User', 'details']).then(() => noop());
    }

  onDocumentArchive(documentId: number): void {
    const confirmArchive = confirm('Are you sure you want to archive this document?');

    if (confirmArchive) {
      this.documentService
        .archiveDocument(documentId)
        .pipe(first())
        .subscribe(
          () => {
            console.log('Document archived successfully.');
            this.refreshFoldersAndTags()
          },
          (error) => {
            console.error('Error archiving document:', error);
          }
        );
    }
  }

  onFolderArchive(folderId: number): void {
    const confirmArchive = confirm('Are you sure you want to archive this folder?');

    if (confirmArchive) {
      this.folderService
        .archiveFolder(folderId)
        .pipe(first())
        .subscribe(
          () => {
            console.log('Folder archived successfully.');
            this.refreshFoldersAndTags()
          },
          (error) => {
            console.error('Error archiving folder:', error);
          }
        );
    }
  }

    onDocumentLinkClick(documentId: number): void {
        this.router.navigate(['app', 'document-link-list'], {
            queryParams: {
                companyId: this.selectedCompanyId,
                documentId: documentId,
                selectedItem: this.selectedItem,
                selectedTopBarOption: this.selectedTopBarOption,
            },
        }).then(() => noop());
    }

    onFolderLinkClick(folderId: number): void {
        this.router.navigate(['app', 'folder-link-list'], {
            queryParams: {
                companyId: this.selectedCompanyId,
                folderId: folderId,
                selectedItem: this.selectedItem,
                selectedTopBarOption: this.selectedTopBarOption,
            },
        }).then(() => noop());
    }

    onFolderAdd(): void {
        this.folderService.getRootFolderById(this.selectedCompanyId )
            .pipe(first())
            .subscribe(
                (folder: FolderData) => {
                    this.selectedFolderId = folder.folderId;
                },
                (error) => {
                    console.error('Error fetching user details:', error);
                }
            );
        this.router.navigate(['app', 'add-folder'], {
            queryParams: {
                companyId: this.selectedCompanyId,
                folderId: this.selectedFolderId,
                selectedItem: this.selectedItem,
                selectedTopBarOption: this.selectedTopBarOption,
            },
        }).then(() => noop());
    }

    onDocumentAdd(): void {

        this.folderService.getRootFolderById(this.selectedCompanyId )
            .pipe(first())
            .subscribe(
                (folder: FolderData) => {
                    this.selectedFolderId = folder.folderId;
                },
                (error) => {
                    console.error('Error fetching user details:', error);
                }
            );
        this.router.navigate(['app', 'add-document'], {
            queryParams: {
                companyId: this.selectedCompanyId,
                folderId: this.selectedFolderId,
                selectedItem: this.selectedItem,
                selectedTopBarOption: this.selectedTopBarOption,
            },
        }).then(() => noop());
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
}
