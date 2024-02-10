import {Component} from '@angular/core';
import {AuthenticationService} from '../../services/authentication.service';
import {noop} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {LinkableService} from "../../services/Linkable.service";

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
      const companyId = +this.route.snapshot.paramMap.get("companyId");

      this.onDownload(this.route.snapshot.paramMap.get("id"), companyId)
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
    this.authenticationService.login(this.username, this.password, this.redirectRoute);
    console.log(this.route.snapshot.paramMap.get("companyId"))
    const companyId = +this.route.snapshot.paramMap.get("companyId");
    console.log(companyId)

    // Assuming login is synchronous and you want to proceed with download after login
    this.onDownload(this.route.snapshot.paramMap.get("id"), companyId);
  }



  onRegister() {
    this.router.navigate(['register']).then(() => noop());
  }}
