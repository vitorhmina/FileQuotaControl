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

@Component({
    selector: 'fqc-home',
    templateUrl: './company-details.component.html',
    styleUrls: ['./company-details.component.less']
})
export class CompanyDetailsComponent {
    // Properties related to companies
    selectedCompanyId: number;
    companyList: CompanyData[];
    showCompanyList: boolean = false;

    // User data and UI state
    loggedInUserData: UserData;
    selectedItem: string;
    selectedTopBarOption: string;

    constructor(
        private readonly companyService: CompanyService,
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

        console.log(this.loggedInUserData)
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
                this.router.navigate(['app', 'root-view'], {
                    queryParams: {
                        companyId: this.selectedCompanyId,
                        selectedItem: this.selectedItem,
                        selectedTopBarOption: this.selectedTopBarOption,
                    },
                }).then(() => noop());
                break;
            case 'Company':
                break;
            case 'Teams':
                // Handle Teams tab selection
                break;
            case 'Support':
                // Handle Support tab selection
                break;
            default:
                break;
        }
    }

    onCompanySelect(selectedCompanyId: number) {
        this.selectedCompanyId = selectedCompanyId;
        this.selectedItem = 'Overview';
        this.selectedTopBarOption = 'Documents';
        this.router.navigate(['app', 'home1'], {
            queryParams: {
                companyId: this.selectedCompanyId,
                selectedItem: this.selectedItem,
                selectedTopBarOption: this.selectedTopBarOption,
            },
        }).then(() => noop());
    }
}
