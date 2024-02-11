import {Component} from '@angular/core';
import {AuthenticationService} from '../../services/authentication.service';
import {noop} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {LinkableService} from "../../services/Linkable.service";

@Component({
  selector: 'fqc-login1',
  templateUrl: './download-public.component.html',
  styleUrls: ['./download-public.component.less']
})
export class DownloadPublicComponent {
  private redirectRoute = ['app', 'root-view'];

  username: string;
  password: string;

  constructor(private readonly authenticationService: AuthenticationService, private linkableService: LinkableService, private readonly router: Router, private route: ActivatedRoute) {
      this.onDownload(this.route.snapshot.paramMap.get("id"))
  }

  onDownload(id: string) {
    this.linkableService.downloadPublicLinkable(id).subscribe(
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
  }

  onRegister() {
    this.router.navigate(['register']).then(() => noop());
  }}
