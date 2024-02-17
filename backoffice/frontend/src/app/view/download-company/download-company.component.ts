import {Component} from '@angular/core';
import {AuthenticationService} from '../../services/authentication.service';
import {noop} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {LinkableService} from "../../services/Linkable.service";
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'fqc-login1',
  templateUrl: './download-company.component.html',
  styleUrls: ['./download-company.component.less']
})
export class DownloadCompanyComponent {
  private redirectRoute = ['app', 'root-view'];

  username: string;
  password: string;

  constructor(private readonly authenticationService: AuthenticationService, private linkableService: LinkableService, private readonly router: Router, private route: ActivatedRoute) {
    if (this.authenticationService.getUserData()) {
    }
    else {
      alert("To process this download you must log in.")
    }
  }

  onDownload(id: string, companyId: number) {
    this.linkableService.downloadCompanyLinkable(id, companyId).subscribe(
      (data: Blob) => {
        // Assuming the server returns a Blob
        const blob = new Blob([data], {type: 'application/octet-stream'});
      },
      (error) => {
        // Handle the download error
        console.error('Error downloading document:', error);
      }
    );
  }


  onLogin(): void {
    const companyId = +this.route.snapshot.paramMap.get('companyId');
    console.log(companyId)

    // Assuming login is synchronous
    this.authenticationService.login(this.username, this.password, this.redirectRoute);

    // Initiate the download after login
    this.linkableService.downloadCompanyLinkable(
      this.route.snapshot.paramMap.get('id'),
      companyId
    ).subscribe(
      (data: Blob) => {
        // Assuming the server returns a Blob
        const blob = new Blob([data], { type: 'application/octet-stream' });
        // Handle the blob, for example, initiate a download
      },
      (error) => {
        // Handle the download error, show a user-friendly message
        console.error('Error downloading document:', error);
        // You might want to notify the user about the error
      }
    );
  }

  onRegister() {
    this.router.navigate(['register']).then(() => noop());
  }}
