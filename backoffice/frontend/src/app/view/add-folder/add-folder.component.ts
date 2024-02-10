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
import {UserTypeData} from "../../model/UserTypeData";
import {UserTypeService} from "../../services/UserType.service";
import { switchMap } from 'rxjs/operators';

@Component({
    selector: 'fqc-home',
    templateUrl: './add-folder.component.html',
    styleUrls: ['./add-folder.component.less']
})
export class AddFolderComponent {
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

  name: string;
  selectedFolderId: number;

  file: File;
  selectedFiles: FileList | null = null;

  constructor(
    private readonly companyService: CompanyService,
    private readonly folderService : FolderService,
    private readonly documentService : DocumentService,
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
    });

    this.getRemainingQuota();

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

  async createFolder(): Promise<void> {
    if (!this.name) {
      alert('Folder name is required');
      return;
    }

    // Se não há arquivos selecionados, criar apenas a pasta principal
    if (!this.selectedFiles || this.selectedFiles.length === 0) {
      await this.folderService.createFolder(this.name, this.selectedCompanyId, this.selectedFolderId).toPromise();

      // Navegar para a visualização da pasta raiz
      this.router.navigate(['app', 'root-folder-view'], {
        queryParams: {
          companyId: this.selectedCompanyId,
          folderId: this.selectedFolderId,
          selectedItem: this.selectedItem,
          selectedTopBarOption: this.selectedTopBarOption,
        },
      });

      return;
    }

    // Se há arquivos selecionados, criar a pasta principal e os subdocumentos
    const folderData = await this.folderService.createFolder(this.name, this.selectedCompanyId, this.selectedFolderId).toPromise();
    const rootFolderId = folderData.folderId;
    const folderMap = new Map<string, number>(); // Mapa para armazenar IDs de pastas já criadas

    for (let i = 0; i < this.selectedFiles.length; i++) {
      const file = this.selectedFiles[i];
      const path = file.webkitRelativePath; // Obter o caminho do arquivo

      if (path && path.includes('/')) {
        const folders = path.split('/');

        let currentFolderId = rootFolderId;

        for (let j = 0; j < folders.length - 1; j++) {
          const folderName = folders[j];

          if (!folderMap.has(folderName)) {
            const subFolderData = await this.folderService.createFolder(folderName, this.selectedCompanyId, currentFolderId).toPromise();
            folderMap.set(folderName, subFolderData.folderId);
          }

          currentFolderId = folderMap.get(folderName)!;
        }

        const fileName = folders[folders.length - 1];
        await this.documentService.createDocument(fileName, '', currentFolderId, file).toPromise();
      } else {
        await this.documentService.createDocument(file.name, '', rootFolderId, file).toPromise();
      }
    }

    // Navegar para a visualização da pasta raiz
    this.router.navigate(['app', 'root-folder-view'], {
      queryParams: {
        companyId: this.selectedCompanyId,
        folderId: this.selectedFolderId,
        selectedItem: this.selectedItem,
        selectedTopBarOption: this.selectedTopBarOption,
      },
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

  onFolderSelected(event: any): void {
    // Obtém os arquivos selecionados
    this.selectedFiles = event.target.files;

    // Verifica se há arquivos selecionados
    if (this.selectedFiles && this.selectedFiles.length > 0) {
      console.log("Arquivos selecionados:");

      // Itera sobre cada arquivo selecionado para registrar suas informações
      for (let i = 0; i < this.selectedFiles.length; i++) {
        const file = this.selectedFiles[i];
        console.log("Nome do arquivo:", file.name);
        console.log("Tipo do arquivo:", file.type);
        console.log("Tamanho do arquivo:", file.size, "bytes");
        console.log("Caminho do arquivo:", file.webkitRelativePath); // Verifica se o navegador suporta webkitRelativePath
        console.log("---------------------------------------------");
      }
    } else {
      console.log("Nenhum arquivo selecionado.");
    }
  }
}
