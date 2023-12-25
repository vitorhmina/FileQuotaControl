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
    templateUrl: './root-view.component.html',
    styleUrls: ['./root-view.component.less']
})
export class RootViewComponent {
    // Properties related to companies
    selectedCompanyId: number;
    companyList: CompanyData[];
    showCompanyList: boolean = false;

    // Properties related to folders
    selectedFolderId: number;
    folderList: FolderData[] = [];
    folderTagsMap: { [key: number]: TagData[] } = {};

    // Properties related to documents
    documentList: DocumentData[] = [];
    documentTagsMap: { [key: number]: TagData[] } = {};

    // User data and UI state
    loggedInUserData: UserData;
    loggedInUserCompanyData: UserCompanyData;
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
            this.selectedItem = params['selectedItem'];
            this.selectedTopBarOption = params['selectedTopBarOption'];
        });

        this.refreshFoldersAndTags();
        this.refreshLoggedInUser();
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

    // Add this method to fetch the user's role in the selected company
    private fetchUserRoleInCompany(): void {
        this.userCompanyService
            .getUserRoleInCompany(this.loggedInUserData.userId, this.selectedCompanyId)
            .pipe(first())
            .subscribe(
                (userCompanyData: UserCompanyData) => {
                    console.log(this.loggedInUserData.userId)
                    console.log(this.selectedCompanyId)
                    // Use the userRole as needed
                    this.loggedInUserCompanyData = userCompanyData;
                    console.log(this.loggedInUserCompanyData.role)
                },
                (error) => {
                    // Handle error (show a message, log it, etc.)
                    console.error('Error fetching user role:', error);
                }
            );
    }


    toggleCompanyList(): void {
        this.showCompanyList = !this.showCompanyList;
    }

    onItemSelected(item: string): void {
        if (item === 'Overview' || item === 'Trash' || item === 'Shared') {
        }

        this.selectedItem = item;
        // Add additional logic if needed when an item is selected
    }

    onTopBarItemSelected(item: string): void {
        this.selectedTopBarOption = item;

        // Add additional logic if needed when a top bar item is selected
        // For example, navigate to a specific view based on the selected option
        switch (item) {
            case 'Documents':
                this.refreshFoldersAndTags();
                break;
            case 'Company':
                this.router.navigate(['app', 'Company', 'details'], {
                    queryParams: {
                        companyId: this.selectedCompanyId,
                        selectedItem: this.selectedItem,
                        selectedTopBarOption: this.selectedTopBarOption,
                    },
                }).then(() => noop());
                break;
            case 'Teams':
                this.router.navigate(['app', 'Company', 'employees'], {
                    queryParams: {
                        companyId: this.selectedCompanyId,
                        selectedItem: this.selectedItem,
                        selectedTopBarOption: this.selectedTopBarOption,
                    },
                }).then(() => noop());
                break;
            case 'Support':
                // Handle Support tab selection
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


        this.fetchUserRoleInCompany();

        // Refresh folders and tags when the company is selected
        this.refreshFoldersAndTags();
    }

    private refreshFoldersAndTags(): void {
        if (this.selectedCompanyId) {
            this.folderService
                .listFoldersInsideRootFolder(this.selectedCompanyId)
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

            // Fetch documents for the current folder
            this.documentService
                .listRootFolderDocuments(this.selectedCompanyId)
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
                    }
                });
        } else {
            this.folderList = [];
            this.folderTagsMap = {};
            this.documentList = [];
            this.documentTagsMap = {};
        }
    }


    onFolderClick(folderId: number): void {
        // Fetch folders inside the clicked folder
        this.folderService
            .listFoldersInsideFolder(folderId)
            .pipe(first())
            .subscribe((folderResult: FolderData[]) => {
                this.folderList = folderResult;

                // Check if there are subfolders
                if (this.folderList && this.folderList.length > 0) {
                    // Iterate through each subfolder
                    this.folderList.forEach(subfolder => {
                        // Fetch tags for the current subfolder
                        this.tagService
                            .listFolderTags(subfolder.folderId)
                            .pipe(first())
                            .subscribe((tags: TagData[]) => {
                                // Assign the tags to the subfolder in the map
                                this.folderTagsMap[subfolder.folderId] = tags;

                                subfolder.creationDate = new Date(subfolder.creationDate).toLocaleDateString();
                            });
                    });
                }
            });

        // Fetch documents inside the clicked folder
        this.documentService
            .listFolderDocuments(folderId)
            .pipe(first())
            .subscribe((documentResult: DocumentData[]) => {
                this.documentList = documentResult;

                // Check if there are documents
                if (this.documentList && this.documentList.length > 0) {
                    // Iterate through each document
                    this.documentList.forEach(document => {
                        // Fetch tags for the current document
                        this.tagService
                            .listDocumentTags(document.documentId)
                            .pipe(first())
                            .subscribe((tags: TagData[]) => {
                                // Assign the tags to the document in the map
                                this.documentTagsMap[document.documentId] = tags;

                                document.creationDate = new Date(document.creationDate).toLocaleDateString();
                            });
                    });
                }
            });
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
                    // Refresh documents and tags after the update is successful
                    this.onFolderClick(this.selectedFolderId);

                    // Optionally, you can perform any additional actions after successful update
                },
                (error) => {
                    // Handle error (show a message, log it, etc.)
                    console.error('Error updating document name:', error);
                }
            );

        // Disable edit mode after confirming
        this.disableEditMode();
    }

    onDocumentEditCancel(): void {
        // Handle cancel logic here
        // For example, you can reset the name input or perform any other actions needed

        // Disable edit mode after canceling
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

                        // Refresh documents and tags after deletion
                        this.onFolderClick(this.selectedFolderId);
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
}
