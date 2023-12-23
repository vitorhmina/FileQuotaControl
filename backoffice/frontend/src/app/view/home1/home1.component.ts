import {Component, Renderer2} from '@angular/core';
import { CompanyData } from "../../model/CompanyData";
import { CompanyService } from "../../services/Company.service";
import {first, noop} from "rxjs";
import { AuthenticationService } from "../../services/authentication.service";
import { UserData } from "../../model/UserData";
import { FolderData } from "../../model/FolderData";
import { FolderService } from "../../services/Folder.service";
import { TagData } from "../../model/TagData";
import { TagService } from "../../services/Tag.service";
import {DocumentData} from "../../model/DocumentData";
import {DocumentService} from "../../services/Document.service";
import {LinkableData} from "../../model/LinkableData";
import {Router} from "@angular/router";

@Component({
  selector: 'fqc-home',
  templateUrl: './home1.component.html',
  styleUrls: ['./home1.component.less']
})
export class Home1Component {
  selectedCompanyId: number;
  companyList: CompanyData[];
  selectedFolderId: number;
  folderList: FolderData[];
  documentList: DocumentData[];
  folderTagsMap: { [key: number]: TagData[] } = {}; // Map to store tags for each folder
  showCompanyList: boolean = false;
  userData: UserData;
  selectedItem: string;
  editModeFolderName: string;

  constructor(
    private readonly companyService: CompanyService,
    private readonly folderService: FolderService,
    private readonly documentService: DocumentService,
    private readonly tagService: TagService,
    private readonly authenticationService: AuthenticationService,
    private readonly router: Router,
  ) {
  }

  ngOnInit(): void {
    this.refreshCompaniesList();
  }

  private refreshCompaniesList(): void {
    this.companyService
      .listUserEnrolledCompanies()
      .pipe(first())
      .subscribe((result: CompanyData[]) => {
        this.companyList = result;
      });
  }

  toggleCompanyList(): void {
    this.showCompanyList = !this.showCompanyList;
  }

  onItemSelected(item: string): void {
    if (item === 'Overview' || item === 'Trash' || item === 'Shared') {
      //this.selectedCompanyId = null; // Clear selected company when Overview, Trash, or Shared is selected
    }

    this.selectedItem = item;
    // Add additional logic if needed when an item is selected
  }

  onCompanySelect(selectedCompanyId: number) {
    this.selectedCompanyId = selectedCompanyId;

    this.selectedItem = 'Overview';

    // Refresh folders and tags when the company is selected
    this.refreshFoldersAndTags();
  }

  private refreshFoldersAndTags(): void {
    if (this.selectedCompanyId) {
      this.folderService
        .listCompanyFolders(this.selectedCompanyId)
        .pipe(first())
        .subscribe((result: FolderData[]) => {
          this.folderList = result;

          // Check if there are folders
          if (this.folderList && this.folderList.length > 0) {
            // Iterate through each folder
            this.folderList.forEach(folder => {
              // Fetch tags for the current folder
              this.tagService
                .listFolderTags(folder.folderId)
                .pipe(first())
                .subscribe((tags: TagData[]) => {
                  // Assign the tags to the folder in the map
                  this.folderTagsMap[folder.folderId] = tags;

                  folder.creationDate = new Date(folder.creationDate).toLocaleDateString();

                });
            });
          }
        });
    } else {
      this.folderList = [];
      this.folderTagsMap = {};
    }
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
    editModeFolder: FolderData;

    editMode: boolean = false;

    enableEditMode(folder: FolderData): void {
        this.editModeFolder = folder;
        this.editModeFolderName = folder.name;
        this.editMode = true;
    }

    disableEditMode(): void {
        this.editModeFolder = null;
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

}
