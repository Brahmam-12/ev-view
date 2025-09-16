import { Component, AfterViewInit } from "@angular/core";
import { LocalDataSource } from "ng2-smart-table";
import { NbToastrService } from '@nebular/theme';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UsersApiService } from "./users.service";
import { UserData } from "./userData";
import { LocalS } from "../../auth/utils/Locstorage";
import { Role } from "../../auth/models";
import { AddUserComponent } from './add-user/add-user.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { DeleteUserComponent } from './delete-user/delete-user.component';

@Component({
  selector: 'users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
})
export class UsersComponent implements AfterViewInit {
  users = [];
  userData: UserData;
  source: LocalDataSource;
  roles = [{ name: 'Admin', value: 0 }, { name: 'User', value: 1 }];
  loading = false;
  isAdmin = false;
  currentUserName = "";

  settings = {
    columns: {
      username: {
        title: 'Email'
      },
      role: {
        title: 'Role',
        filter: false,
        valuePrepareFunction: function (cell) {
          if (cell == 0)
            return 'Admin';
          if (cell == 1)
            return 'User';
        },
      },
    },
    actions: {
      position: 'right',
    },
    add: {
      addButtonContent: '<i class="nb-plus"></i>',
    },
    edit: {
      editButtonContent: '<i class="nb-edit"></i>',
    },
    delete: {
      deleteButtonContent: '<i class="nb-trash"></i>',
    },
    pager: {
      perPage: 15,
    },
    mode: 'external',
  };

  constructor(private modalService: NgbModal, private userService: UsersApiService, private toastrService: NbToastrService) {
    this.source = new LocalDataSource();
  }

  ngAfterViewInit() {
    this.isAdmin = this.getRole();
    this.currentUserName = this.getCurrentUser();
    this.getUsers();
  }

  getUsers() {
    this.users = [];
    this.loading = true;
    if (this.isAdmin) {
      this.userService.getAllUsers().subscribe((result: UserData[]) => {
        result.forEach(user => {
          this.users.push(user);
        });
        this.source.load(this.users);
        this.loading = false;
      });
    } else {
      this.userService.getUserOnly(this.currentUserName).subscribe((result: UserData[]) => {
        result.forEach(user => {
          this.users.push(user);
        });
        this.source.load(this.users);
        this.loading = false;
      });
    }
  }

  getRole(): boolean {
    let loginUserRole = LocalS.getRole();
    if (loginUserRole == Role.Admin) {
      return true;
    } else {
      return false;
    }
  }

  getCurrentUser(): string {
    let loginUser: string = LocalS.getUsername();
    return loginUser;
  }

  openAddUser() {
    if (this.isAdmin) {
      this.userData = { username: "", password: "", role: 1 };

      const activeModal = this.modalService.open(AddUserComponent, { size: 'sm', backdrop: 'static' });
      activeModal.componentInstance.user = this.userData;
      activeModal.result.then(res => {
        if (res != false) {
          this.getUsers();
        }
      });
    } else {
      this.toastrService.warning("You don't have permission to Add Users", 'Permission Denied', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  openEditUser(eventData) {
    if (this.isAdmin || this.currentUserName == eventData.username) {
      this.userData = eventData;

      const activeModal = this.modalService.open(EditUserComponent, { size: 'sm', backdrop: 'static' });
      if (this.isAdmin) {
        activeModal.componentInstance.canEditRole = true;
      } else {
        activeModal.componentInstance.canEditRole = false;
      }
      activeModal.componentInstance.user = this.userData;

      activeModal.result.then(res => {
        if (res != false) {
          this.getUsers();
        }
      });
    } else {
      this.toastrService.warning("You don't have permission to Edit Users", 'Permission Denied', { icon: 'edit-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  openDeleteUser(eventData) {
    if (this.isAdmin) {
      this.userData = eventData;

      const activeModal = this.modalService.open(DeleteUserComponent, { size: 'sm', backdrop: 'static' });
      activeModal.componentInstance.user = this.userData;
      activeModal.result.then(res => {
        if (res != false) {
          this.getUsers();
        }
      });
    } else {
      this.toastrService.warning("You don't have permission to Delete Users", 'Permission Denied', { icon: 'trash-2-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }
}
