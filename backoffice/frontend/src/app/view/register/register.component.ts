import {Component} from '@angular/core';
import {AuthenticationService} from '../../services/authentication.service';
import {first, noop} from 'rxjs';
import {Router} from '@angular/router';
import {UserData} from "../../model/UserData";
import {UserService} from "../../services/User.service";

@Component({
  selector: 'fqc-login',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.less']
})
export class RegisterComponent {

  username: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;

  constructor(
      private readonly userService: UserService,
      private readonly router: Router
  ) {}

  onRegister() {
    if (!this.username || !this.firstName || !this.lastName || !this.email || !this.password) {
      // Show an error message to the user, indicating that all fields must be filled
      alert('All fields must be filled');
    } else {
      this.userService
          .registerUser(this.username, this.firstName, this.lastName, this.email, this.password)
          .pipe(first())
          .subscribe((result: UserData) => {
            if (result) {
              alert('Account created successfully');

              this.router.navigate(['login']).then(() => noop());
            }
          },
          (error) => {
            console.error('Error during user registration:', error);
          });
    }
  }
}
