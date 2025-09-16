import { Component, AfterViewInit } from '@angular/core';
import { LocalDataSource } from "ng2-smart-table";
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NbToastrService } from '@nebular/theme';
import { SmsData } from "./smsData";
import { Role } from "../../auth/models";
import { LocalS } from "../../auth/utils/Locstorage";
import { SmsService } from './sms-config.service';
import { AddSmsConfigComponent } from './add-sms-config/add-sms-config.component';
import { EditSmsConfigComponent } from './edit-sms-config/edit-sms-config.component';
import { DeleteSmsConfigComponent } from './delete-sms-config/delete-sms-config.component';



@Component({
  selector: 'sms-config',
  templateUrl: './sms-config.component.html',
  styleUrls: ['./sms-config.component.scss']
})
export class SmsConfigComponent {

  sms = [];
  smsData: SmsData
  source: LocalDataSource;
  types = [{ name: 'Global', value: 'Global' }, { name: 'User', value: 'User' }];
  loading = false;
  isAdmin = false;
  currentUserName = "";

  settings = {
    columns: {
      accountSid: {
        title: 'Account Sid',
      },
      from_phone: {
        title: 'Phone Number',
      },
      // status: {
      //   title: 'Status',
      //   valuePrepareFunction: function (cell) {
      //     if (cell == 'false')
      //       return 'Default';
      //     if (cell == 'true')
      //       return 'Custom';
      //   }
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
  constructor(private modalService: NgbModal, private toastrService: NbToastrService, private smsService: SmsService) {
    this.source = new LocalDataSource();
  }

  ngAfterViewInit() {
    this.isAdmin = this.getRole();
    this.currentUserName = this.getCurrentUser();
    this.getSmsConfig();
  }

 datatest = [];
  getSmsConfig() {
    this.sms = [];
    this.loading = true;
    if (this.isAdmin) {
      this.smsService.getAllSms().subscribe((result: any) => {
        this.datatest = result
        
        result.forEach(data => {
          let smsData = { "accountSid": this.maskPartialData(data.settings.accountSid,0,50),  "tokenid": this.maskPartialData(data.settings.tokenid,0,50), "id": data.id, "status":String(data.status), "from_phone": this.maskPartialData(data.settings.from_phone,0,30) }
          this.sms.push(smsData);
        });
        this.source.load(this.sms);
        this.loading = false;
      });
    } else {
      this.sms = [{ host: "No Data" }]
      this.source.load(this.sms);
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
  openAddSmsConfig() {
    this.getSmsConfig();
    if(this.datatest.length == 0){
      this.smsData = { accountSid: "", tokenid: "", from_phone: "", status: true };
      const activeModal = this.modalService.open(AddSmsConfigComponent, { size: 'sm', backdrop: 'static' });
      activeModal.componentInstance.data = this.smsData;
      activeModal.componentInstance.allData = this.sms;
      activeModal.result.then(res => {
        if (res != false) {
          this.getSmsConfig();
        }
      });
      this.loading = false
    }else{
      this.toastrService.warning("","SMS Configuration already exists", { icon: 'person-add-outline', destroyByClick: true, duration: 5000, limit: 3 });
  }
  this.loading= false
  }
  openEditSmsConfig(eventData) {
    if (this.isAdmin) {
      this.smsData = eventData;

      const activeModal = this.modalService.open(EditSmsConfigComponent, { size: 'sm', backdrop: 'static' });
      if (this.isAdmin) {
        activeModal.componentInstance.canEditRole = true;
      } else {
        activeModal.componentInstance.canEditRole = false;
      }
      activeModal.componentInstance.data = this.smsData;
      activeModal.componentInstance.allData = this.smsData;
      activeModal.result.then(res => {
        if (res != false) {
          this.getSmsConfig();
        }
      });
    } else {
      this.toastrService.warning("You don't have permission to Edit Users", 'Permission Denied', { icon: 'edit-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
    this.loading = false
  }
  openDeleteSmsConfig(eventData) {
    if (this.isAdmin) {
      this.smsData = eventData;

      const activeModal = this.modalService.open(DeleteSmsConfigComponent, { size: 'sm', backdrop: 'static' });
      activeModal.componentInstance.data = this.smsData;
      activeModal.result.then(res => {
        if (res != false) {
          this.getSmsConfig();
        }
      });
    } else {
      this.toastrService.warning("You don't have permission to Delete Users", 'Permission Denied', { icon: 'trash-2-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
    this.loading = false
    this.getSmsConfig()
    this.source.load(this.sms)
  }

  maskPartialData(data: string, start: number, end: number): string {
    const visibleLength = end - start;
    const maskedPart = data.substr(start, visibleLength).replace(/./g, '*');
    return data.substr(0, start) + maskedPart + data.substr(end);
  }
  
 
}
