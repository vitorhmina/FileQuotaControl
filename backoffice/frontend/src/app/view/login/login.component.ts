import {Component} from '@angular/core';
import {AuthenticationService} from '../../services/authentication.service';
import {noop} from 'rxjs';
import {Router} from '@angular/router';

@Component({
  selector: 'fqc-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.less']
})
export class LoginComponent {
  private redirectRoute = ['app', 'root-view'];

  username: string;
  password: string;

  constructor(private readonly authenticationService: AuthenticationService, private readonly router: Router) {
    if (this.authenticationService.getUserData()) {
      this.router.navigate(this.redirectRoute).then(() => noop());
    }
  }

  onLogin(): void {
    this.authenticationService.login(this.username, this.password, this.redirectRoute);
  }

  onRegister() {
    this.router.navigate(['register']).then(() => noop());
  }}
