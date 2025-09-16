import { Component, OnInit } from '@angular/core';
import { LocalDataSource } from "ng2-smart-table";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { NbToastrService } from '@nebular/theme';
//import { CustomerInfo } from '../customers/customerInfo';
import { Role } from "../../auth/models";
import { LocalS } from '../../auth/utils/Locstorage';
import { AlertsService } from '../alerts/alerts.service';
import { AddSiemAlertConfigComponent } from './add-siem-alert-config/add-siem-alert-config.component';
import { AlertData } from './alertData';
import { SiemAlertsModule } from './siem-alert-config.module';
import { AlertDataInfo } from './alertDataInfo';
 import { EditSiemAlertConfigComponent } from './edit-siem-alert-config/edit-siem-alert-config.component';
 import { DeleteSiemAlertConfigComponent } from './delete-siem-alert-config/delete-siem-alert-config.component';

@Component({
  selector: 'siem-alert-config',
  templateUrl: './siem-alert-config.component.html',
  styleUrls: ['./siem-alert-config.component.scss']
})
export class SiemAlertConfigComponent implements OnInit {
  alertData:AlertData;
  alertDataInfo:AlertDataInfo
  customers = [];
  default = [];
  source: LocalDataSource;
  alerts = [];
  id: any;
  loading = false;
  isAdmin = false;

  settings = {
    columns: {
      customer_name: {
        title: 'Customer Name'
      },
      customer_id: {
        title: 'Customer ID'
      },
      level: {
        title: 'Alert Level',
      },
      server_ip:{
        title:'Server IP'
      },
      period:{
        title:'Time Period'
      },
      enable_alert: {
        title: 'Enabled',
        filter: false,
      },
    },
    mode: 'external',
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
      display: true,
      perPage: 20,
    },
    noDataMessage: ""
  };
  constructor(private modalService: NgbModal, private alertService: AlertsService, private toastrService: NbToastrService) {
    this.source = new LocalDataSource();
   }

  ngOnInit(): void {
    this.isAdmin = this.getRole(); 
    this.getData()
  }
  getRole(): boolean {
    let loginUserRole = LocalS.getRole();
    if (loginUserRole == Role.Admin) {
      return true;
    } else {
      return false;
    }
  }

  getData() {
      this.alerts = [];
      this.loading = true;
      this.alertService.getAlertDetails().subscribe((data: AlertDataInfo[]) => {
        data.forEach(result => {
          let temp: AlertData = result.data;
          temp.alert_id = result._id;
          if (temp.stats_name === 'siem_alerts'){
            this.alerts.push(temp);
          }
          
        });
        console.log(this.alerts)
        this.source.load(this.alerts);
        this.loading = false;
      });
  }

  openAddAlert() {
    if (this.isAdmin) {
      this.alertData = {customer_id:"",enable_alert: false,period: "", level: "0", password:'',server_ip:'',username:'',email:'',stats_name:'',phone:'',location:'' };
      const activeModal = this.modalService.open(AddSiemAlertConfigComponent, { size: 'large', backdrop: 'static' });
      activeModal.componentInstance.alertData = this.alertData;
      activeModal.result.then(res => {
        if (res) {
         this.getData()
        }
      });
    } else {
      this.toastrService.warning("You don't have permission to Add Alert Rules", 'Permission Denied', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  openEditAlert(event) {
    if (this.isAdmin) {
      this.alertData = event;
      const activeModal = this.modalService.open(EditSiemAlertConfigComponent, { size: 'large', backdrop: 'static' });
      activeModal.componentInstance.alertData = this.alertData;
      activeModal.result.then(res => {
        if (res) {
          this.getData();
        }
      });
    } else {
      this.toastrService.warning("You don't have permission to Edit Alert Rules", 'Permission Denied', { icon: 'edit-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }
  openDeleteAlert(event) {
    if (this.isAdmin) {
      this.alertData = event;
      const activeModal = this.modalService.open(DeleteSiemAlertConfigComponent, { size: 'sm', backdrop: 'static' });
      activeModal.componentInstance.alertData = this.alertData;
      activeModal.result.then(res => {
        if (res) {
          this.getData();
        }
      });
    } else {
      this.toastrService.warning("You don't have permission to Delete Alert Rules", 'Permission Denied', { icon: 'trash-2-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }
}
