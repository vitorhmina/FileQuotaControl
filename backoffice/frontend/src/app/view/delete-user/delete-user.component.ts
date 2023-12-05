import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/User.service';
import { first, noop } from 'rxjs';
import { UserData } from '../../model/UserData';
import { Router } from '@angular/router';

@Component({
  selector: 'app-delete-user',
  templateUrl: './delete-user.component.html',
  styleUrls: ['./delete-user.component.less']
})
export class DeleteUserComponent implements OnInit {
  id: number | null = null;
  username: string = '';
  selectedUser: UserData | null = null;
  userList: UserData[] = [];

  constructor(
    private readonly userService: UserService,
    private readonly router: Router,
  ) {}

  ngOnInit() {
    this.userService.listUsers().subscribe(
      (users: UserData[]) => {
        this.userList = users;
      },
      error => {
        console.error('Error fetching user list:', error);
      }
    );
  }

  onButtonClick(): void {

    const userIdNumber: number = +this.id;

    if (!userIdNumber) {
      alert('Please select a user to delete');
    } else {
      const selectedUser = this.userList.find(user => user.id === userIdNumber);
      if (selectedUser) {
        this.username = selectedUser.username;
      }

      const confirmDelete = confirm(`Are you sure you want to delete ${this.username}?`);
      console.log("teste");
      console.log("Username: ", this.username);
      console.log("Id: ", userIdNumber);

      if (confirmDelete) {
        this.userService
          .deleteUser(userIdNumber)
          .pipe(first())
          .subscribe(() => {
            console.log('User deleted successfully');
            // User deletion was successful; navigate to a success page or home page
            this.router.navigate(['app', 'api-index']).then(() => noop());
          });
      }
    }
  }
}
