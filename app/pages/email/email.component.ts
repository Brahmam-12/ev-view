import { Component, AfterViewInit } from '@angular/core';
import { LocalDataSource } from "ng2-smart-table";
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NbToastrService } from '@nebular/theme';
import { EmailData } from "./emailData";
import { AddEmailComponent } from './add-email/add-email.component';
import { EmailService } from './email.service';
import { Role } from "../../auth/models";
import { LocalS } from "../../auth/utils/Locstorage";
import { EditEmailComponent } from './edit-email/edit-email.component';
import { DeleteEmailComponent } from './delete-email/delete-email.component';

@Component({
  selector: 'email',
  templateUrl: './email.component.html',
  styleUrls: ['./email.component.scss']
})
export class EmailComponent implements AfterViewInit {
  emails = [];
  emailData:EmailData
  source: LocalDataSource;
  types = [{ name: 'Global', value: 'Global' }, { name: 'User', value: 'User' }];
  loading = false;
  isAdmin = false;
  currentUserName = "";

  settings = {
    columns: {
      host: {
        title: 'Host'
      },
      // status: {
      //   title: 'Status',
      //      valuePrepareFunction: function (cell) {
      //     if (cell == true)
      //       return 'Default';
      //     if (cell == false)
      //       return 'Not a Default';
      //      }
      // },
      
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

  constructor(private modalService: NgbModal, private emailService: EmailService, private toastrService: NbToastrService) {
    this.source = new LocalDataSource();
  }

  ngAfterViewInit() {
    this.isAdmin = this.getRole();
    this.currentUserName = this.getCurrentUser();
    this.getUsers();
  }

  getUsers() {
    this.emails = [];
    this.loading = true;
    if (this.isAdmin) {
      this.emailService.getAllEmails().subscribe((result:any) => {
        result.forEach(user => {
          let email={"host":user.settings.host,"id":user.id,"email":this.maskPartialData(user.settings.email,0,40),"password":user.settings.password,"secure":user.settings.secure,"port":user.settings.port,"status":user.status,}
          this.emails.push(email);
        });
        this.source.load(this.emails);
        this.loading = false;
      });
    } else {
      this.emails=[{host:"No Data",type:"--"}]
      this.source.load(this.emails);
        this.loading = false;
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
  openAddEmail(){
    this.emailData = { email: "", password: "",  port: 25, status:true}
      const activeModal = this.modalService.open(AddEmailComponent, { size: 'sm', backdrop: 'static' });
      activeModal.componentInstance.user = this.emailData;
      activeModal.componentInstance.allData = this.emails;
      activeModal.result.then(res => {
        if (res != false) {
          this.getUsers();
        }
      });
  }
  openEditEmail(eventData) {
    if (this.isAdmin ) {
      this.emailData = eventData;
      const activeModal = this.modalService.open(EditEmailComponent, { size: 'sm', backdrop: 'static' });
      if (this.isAdmin) {
        activeModal.componentInstance.canEditRole = true;
      } else {
        activeModal.componentInstance.canEditRole = false;
      }
      activeModal.componentInstance.user = this.emailData;
      activeModal.componentInstance.allData = this.emails;
      activeModal.result.then(res => {
        if (res != false) {
          this.getUsers();
        }
      });
    } else {
      this.toastrService.warning("You don't have permission to Edit Users", 'Permission Denied', { icon: 'edit-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }
  openDeleteEmail(eventData) {
    if (this.isAdmin) {
      this.emailData = eventData;

      const activeModal = this.modalService.open(DeleteEmailComponent, { size: 'sm', backdrop: 'static' });
      activeModal.componentInstance.user = this.emailData;
      activeModal.result.then(res => {
        if (res != false) {
          this.getUsers();
        }
      });
    } else {
      this.toastrService.warning("You don't have permission to Delete Users", 'Permission Denied', { icon: 'trash-2-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }
  maskPartialData(data: string, start: number, end: number): string {
    const visibleLength = end - start;
    const maskedPart = data.substr(start, visibleLength).replace(/./g, '*');
    return data.substr(0, start) + maskedPart + data.substr(end);
  }
  
}
