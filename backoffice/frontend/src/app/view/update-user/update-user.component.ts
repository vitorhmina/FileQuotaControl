import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/User.service';
import { first, noop } from 'rxjs';
import { UserData } from '../../model/UserData';
import { UserTypeData } from '../../model/UserTypeData';
import { Router, ActivatedRoute } from '@angular/router';
import { UserTypeService } from '../../services/UserType.service';
import { AuthenticationService } from '../../services/authentication.service';

@Component({
  selector: 'app-update-user',
  templateUrl: './update-user.component.html',
  styleUrls: ['./update-user.component.less']
})
export class UpdateUserComponent implements OnInit {
  userId: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  userTypeId: number;
  userTypeList: UserTypeData[] = [];
  authToken: string;
  userData: UserData;

  constructor(
    private readonly userService: UserService,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private userTypeService: UserTypeService,
    private authService: AuthenticationService
  ) {}

  ngOnInit() {
    // Fetch user data based on the authentication token
    this.userData = this.authService.getUserData();
    if (!this.userData) {
      console.warn('No user data available. Redirecting to login.');
      this.router.navigate(['login']).then(() => noop());
      return;
    }

    this.userId = this.userData.id;

    this.userTypeService
      .listUserTypes()
      .pipe(first())
      .subscribe((result: UserTypeData[]) => {
        this.userTypeList = result;
      });
  }

  onUpdateClick(): void {
    // Check if any of the fields are blank or null
    console.log("id: ", this.userId)
    console.log("USERNAME: ", this.userData.username)

    if (!this.userData || !this.userData.username || !this.userData.firstName || !this.userData.lastName || !this.userData.email || !this.userData.userTypeId) {
      // Show an error message to the user, indicating that all fields must be filled
      alert('All fields must be filled');
    } else {
      this.userService
        .updateUser(this.userId, this.userData.username, this.userData.firstName, this.userData.lastName, this.userData.email, this.userData.userTypeId)
        .pipe(first())
        .subscribe((result: UserData) => {
          if (result) {
            // User update was successful; navigate to a success page or home page
            this.router.navigate(['app', 'api-index']).then(() => noop());
          }
        });
    }
  }
}
