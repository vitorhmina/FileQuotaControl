import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { first, noop } from 'rxjs';
import { CompanyData } from '../../model/CompanyData';
import { UserData } from '../../model/UserData';
import { FolderData } from '../../model/FolderData';
import { CompanyService } from '../../services/Company.service';
import { FolderService } from '../../services/Folder.service';
import { AuthenticationService } from '../../services/authentication.service';
import { UserCompanyData } from "../../model/UserCompanyData";
import { UserTypeService } from "../../services/UserType.service";

@Component({
  selector: 'fqc-home',
  templateUrl: './user-create-company.component.html',
  styleUrls: ['./user-create-company.component.less']
})
export class UserCreateCompanyComponent implements OnInit {
  selectedCompanyId: number;
  companyList: CompanyData[];
  showCompanyList: boolean = false;
  loggedInUserData: UserData;
  loggedInUserCompanyData: UserCompanyData;
  companyName: string;
  selectedItem: string;
  selectedTopBarOption: string;
  selectedFolderId: number;
  title: string;

  constructor(
    private readonly companyService: CompanyService,
    private readonly folderService: FolderService,
    private readonly userTypeService: UserTypeService,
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

    this.selectedItem = 'AdminOption';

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

  createCompany(): void {
    this.companyService.registerCompany(this.title)
      .pipe(first())
      .subscribe((result: CompanyData) => {
        if (result) {
          this.router.navigate(['app', 'company-list']).then(() => noop());
        }
      });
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
}
