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
    // Already logged in: download straight away. Before, nothing happened in this case.
    if (this.authenticationService.getUserData()) {
      this.onDownload(this.route.snapshot.paramMap.get('id'), +this.route.snapshot.paramMap.get('companyId'));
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
    // The download waits for the login to finish. It used to start at the same time, without
    // a token yet, so it was always refused.
    const companyId = +this.route.snapshot.paramMap.get('companyId');
    const id = this.route.snapshot.paramMap.get('id');
    this.authenticationService.login(this.username, this.password, this.redirectRoute,
      () => this.onDownload(id, companyId));
  }

  onRegister() {
    this.router.navigate(['register']).then(() => noop());
  }}
