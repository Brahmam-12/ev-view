import { Component, OnInit, Input } from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { AlertsService } from '../../alerts/alerts.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NgForm } from '@angular/forms';
import { LocalS } from '../../../auth/utils/Locstorage';
import { AlertData } from '../alertData';
// import { Observable } from 'rxjs';


@Component({
  selector: 'edit-siem-alert-config',
  templateUrl: './edit-siem-alert-config.component.html',
  styleUrls: ['./edit-siem-alert-config.component.scss'],
  providers: [NbToastrService]
})
export class EditSiemAlertConfigComponent implements OnInit {
  @Input() public alertData: AlertData;
  customers=[];
  selectedCustomerID = '';
  phone=''
  location=''
  selectedCustomer=null;
  selectedCustomerName =''
  emailPattern = new RegExp(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
  loading = false;
  isDark: boolean;
  submitClicked = false;
  receiverEmail = "";
  emailInvalid = false;
  validForm = false;
  enabledAlert = false;
  enabledNotifications = false;
  username = ''
  serverip = ''
  password = ''
  alertLevels = [{ name: '0', value: "0" },{ name: '1', value: "1" }, { name: '2', value: "2" }, { name: '3', value: "3" }, { name: '4', value: "4" },{ name: '5', value: "5" }, { name: '6', value: "6" }, { name: '7', value: "7" }, { name: '8', value: "8" },{ name: '9', value: "9" }, { name: '10', value: "10" }, { name: '11', value: "11" }, { name: '12', value: "12" },{ name: '13', value: "13" }, { name: '14', value: "14" }, { name: '15', value: "15"}, { name: '16', value: "16" }];
  selectedAlertLevel = this.alertLevels[0].value;
  periods = [{ name: "5 minutes", value: "5 minutes" }, { name: "15 minutes", value: "15 minutes" }, { name: "1 hour", value: "1 hours" }, { name: "6 hours", value: "6 hours" },{ name: "12 hours", value: "12 hours" }];
  selectedPeriod = this.periods[0].value;
  constructor(private activeModal: NgbActiveModal, private alertService: AlertsService,  private toastrService: NbToastrService) { }

  ngOnInit(): void {
    this.isDark = LocalS.getCurrentTheme() == 'dark' ? true : false;
    this.username = this.alertData.username
    this.receiverEmail = this.alertData.email
    this.location = this.alertData.location
    this.password = this.alertData.password
    this.selectedPeriod = this.alertData.period
    this.serverip = this.alertData.server_ip
    console.log(this.alertData.enable_alert)
    this.enabledNotifications = this.alertData.enable_alert
    this.selectedCustomer =this.alertData.customer_id
    this.selectedAlertLevel = this.alertData.level
    this.phone = this.alertData.phone

    // this.getAllCustomers();
  }
  toggleNotifications(event: boolean) {
    this.enabledNotifications = event;
    this.submitClicked = false;
  }
  changeAlertLevel(event) {
    this.submitClicked = false;
  }
  onEmailInput(){
    this.emailInvalid = false;
    this.submitClicked = false; 
    if (this.receiverEmail) {
      let tempList = this.receiverEmail.split(",");
      tempList.forEach(email => {
        if (this.emailPattern.test(email) == false) {
          this.emailInvalid = true;
          return { 'emails': true };
        }
        });
      return null;
  }
}


onPhoneNumInput(event) {
  //this.submitted = false;
  // allow numeric, num pad, backspace, plus, dash
  if ((event.keyCode >= 48 && event.keyCode <= 57) || (event.keyCode >= 96 && event.keyCode <= 105) || event.keyCode == 8 || event.keyCode == 107 || event.keyCode == 189 || event.keyCode == 187 || event.keyCode == 39 || event.keyCode == 37 || event.keyCode == 61) {
    return true;
  } else {
    return false;
  }
}
updateDisplayedCustomer(data) {
  this.selectedCustomerID = data;
  this.alertService.selectedCustomerID.next(data);
}
submit(form: NgForm) {
  this.submitClicked = true;
  // if (this.selectedCustomer == null || this.selectedCustomer == "") {
  //   return;
  // }
  if (this.serverip == null || this.serverip == "") {
    return;
  }
  if (this.username == null || this.username == "") {
    return;
  }
  if (this.password == null || this.password == "") {
    return;
  }
  if (this.location == null || this.location == "") {
    return;
  }
  if (this.enabledNotifications) {
    this.validForm = false;
    if (form.invalid) {
      return;
    }
    if(this.emailInvalid){
       return;
    }
    this.validForm = true;
  }
  this.alertData.enable_alert = this.enabledNotifications;
  this.alertData.customer_id = this.selectedCustomer;
  this.alertData.username = this.username;
  this.alertData.password = this.password;
  this.alertData.period = this.selectedPeriod;
  this.alertData.level = this.selectedAlertLevel;
  this.alertData.email = this.receiverEmail;
  this.alertData.server_ip = this.serverip;
  this.alertData.phone = this.phone
  this.loading = true;
  console.log(this.alertData)
  let response = this.alertService.editAlertData(this.alertData);
  response.subscribe(res => {
    if (res.status == 200 || res.status == 201) {
      this.toastrService.success('', "Alert Config Edited Successfully", { icon: 'edit-outline', destroyByClick: true, duration: 5000, limit: 3 });
      this.loading = false;
      this.activeModal.close(this.alertData);
    }
  }, err => {
      this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: 'edit-outline', destroyByClick: true, duration: 5000, limit: 3 });
      this.loading = false;
  });
}
cancel() {
  this.activeModal.close(false);
}

}
