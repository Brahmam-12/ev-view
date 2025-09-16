import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NbToastrService, NbThemeService } from '@nebular/theme';
import { DevicesService } from '../devices.service';
import { DeviceInfo } from '../deviceInfo';
import { LocalDataSource } from "ng2-smart-table";
import { router_info } from '../router_Info';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DeleteRouterdataComponent } from './delete-router/delete-routerdata.component';
import { EditRoutersComponent } from './edit-routers-ip/edit-routers.component';
import { EditAddRouterComponent } from './edit-add-router-ip/edit-add-router.component'; 

@Component({
  selector: 'edit-device',
  templateUrl: './edit-device.component.html',
  styleUrls: ['./edit-device.component.scss'],
})
export class EditDeviceComponent implements OnInit, OnDestroy {
  @Input() public devInfo: DeviceInfo;
  @Input() public EditRouter_data: router_info;
  emailPattern = new RegExp(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
  source: LocalDataSource;
  submitted = false;
  okCodes = [200, 201, 202];
  device_id = "";
  isDark = false;
  themeSub: any;
  loading = false;
  enabledDevice = false;
  dates = '';
  date: Date;
  displayValue: string;
  showCalendar: boolean;
  hasenable= false;
  dataRows: any[] = [];
  dawass=[];
  receiverEmail = "";
  phone = "";
  emailInvalid = false;


  settings2 = {
    columns: {
      isp_name: {
        title: 'ISP Name',
      },
      circuit_id: {
        title: 'Circuit ID',
      },
      // bandwidth: {
      //   title: 'Bandwidth (Mbps)',
      // },
      router_ip : {
        title: 'Router IPs ',
      },
      wan_ip: {
        title: 'WAN IPs',
      },
      // isp_contact_person : {
      //   title: 'ISP Contact person',
      // },

      // isp_phone : {
      //   title: 'ISP Phone ',
      // },

      // isp_email : {
      //   title: 'ISP Email ',
      // },
      // isp_cust_name : {
      //   title: 'ISP Customer Name ',
      // },
      // contact_info : {
      //   title: 'Contact Info',
      // },
      user_email: {
        title: 'User Email',
      },
      // user_phone: {
      //   title: 'User Phone',
      // },
      customer_partner: {
        title: 'Customer Partner',
      },
      send_email: {
        title: 'Send Alert',
      },
      user_contact_person: {
        title: 'User Contact person',
      },
      
    },
    mode: "external",
    actions: {
      position: "right",
    },
    add: {
      addButtonContent: "<i class='nb-plus'></i>",
    },
    edit: {
      editButtonContent: '<i class="nb-edit"></i>',
    },
    delete: {
      deleteButtonContent: '<i class="nb-trash"></i>',
      confirmDelete: true,
    },
    pager: {
      perPage: 10,
    },
    noDataMessage: ""
  };

  constructor(private activeModal: NgbActiveModal,private modalService: NgbModal,  private deviceService: DevicesService, private toastrService: NbToastrService, private themeService: NbThemeService) { 
    this.source = new LocalDataSource();
  }

  ngOnInit() {
    this.hasenable=this.devInfo.device_hapair;
    this.device_id = this.devInfo.device_id;
    this.enabledDevice = this.devInfo.device_enabled;
    this.receiverEmail = this.devInfo.email;
    this.phone = this.devInfo.phone;
    this.submitted = false;

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
    this.getRouter_infs()
    this.dates = this.devInfo.license_expiry_date;
    this.date =  new Date(this.dates);
    this.displayValue=this.devInfo.license_expiry_date;
  }

  toggleAlertRule(event: boolean) {
    this.enabledDevice = event;
    this.submitted = false;
  }


  updateLicenseExpiryDate(value: any) {
    if (!value || value === 'Invalid Date') {
      this.devInfo.license_expiry_date = null;
    } else {
      this.devInfo.license_expiry_date = value; 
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
  onEmailInput(){
      this.emailInvalid = false;
      this.submitted = false; 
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

  validateInput(): boolean {
    this.devInfo.device_enabled = this.enabledDevice
    this.devInfo.email = this.receiverEmail
    this.devInfo.phone = this.phone
    if (this.devInfo.device_enabled) {
      this.devInfo.disabled_reason = '';
    }
    if (this.devInfo.device_enabled == false) {
      if (this.devInfo.disabled_reason == null || this.devInfo.disabled_reason.trim() == "") {
        return false;
      }
    }
    if (this.devInfo.device_name == null || this.devInfo.device_name.trim() == "") {
      return false;
    }
    if (this.devInfo.api_key == null || this.devInfo.api_key.trim() == "") {
      return false;
    }
    if (this.devInfo.device_id == null || this.devInfo.device_id.trim() == "") {
      return false;
    }
    if (this.devInfo.city == null || this.devInfo.city.trim() == "") {
      return false;
    }
    if (this.devInfo.state == null || this.devInfo.state.trim() == "") {
      return false;
    }
    if (this.devInfo.country == null || this.devInfo.country.trim() == "") {
      return false;
    }
    
    return true;
  }

  generateKeyID() {
    this.deviceService.getApiKey(this.devInfo);
  }

  copyKey() {
    let selBox = document.createElement('textarea');
    selBox.style.position = 'fixed';
    selBox.style.left = '0';
    selBox.style.top = '0';
    selBox.style.opacity = '0';
    selBox.value = this.devInfo.api_key;
    document.body.appendChild(selBox);
    selBox.focus();
    selBox.select();
    document.execCommand('copy');
    document.body.removeChild(selBox);
  }

  copyDeviceID() {
    let selBox = document.createElement('textarea');
    selBox.style.position = 'fixed';
    selBox.style.left = '0';
    selBox.style.top = '0';
    selBox.style.opacity = '0';
    selBox.value = this.devInfo.device_id;
    document.body.appendChild(selBox);
    selBox.focus();
    selBox.select();
    document.execCommand('copy');
    document.body.removeChild(selBox);
  }

  submit() {
    this.devInfo.email = this.receiverEmail
    this.devInfo.phone = this.phone
    this.submitted = true;
    this.loading = true;
    if (!this.validateInput()) {
      this.loading = false;
      return false;
    }
    this.deviceService.updateDevice(this.device_id, this.devInfo).subscribe(resp => {
      if (this.okCodes.includes(resp.status)) {
        this.toastrService.success("", "Device successfully edited!", { icon: "edit-outline", destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
        this.activeModal.close(this.devInfo);
      }
    }, err => {
      this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: "edit-outline", destroyByClick: true, duration: 5000, limit: 3 });
      this.loading = false;
    });
  }

  
  onDateChange(newDate: Date) {
    this.date = newDate;
    if (this.date instanceof Date && !isNaN(this.date.getTime())) {
      this.displayValue = this.formatDate(this.date);
      this.updateLicenseExpiryDate(this.displayValue); 
    } else {
      this.displayValue = ''; 
      this.updateLicenseExpiryDate(null); 
    }
    this.showCalendar = false;
  }
  

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  toggleCalendar() {
    this.showCalendar = !this.showCalendar;
  }

  cancel() {
    this.activeModal.close(false);
  }

  addRouterIp() {
    this.EditRouter_data = {
      isp_name: "",
      customer_id:this.devInfo.customer_id,
      device_id:this.devInfo.device_id,
      circuit_id: "",
      bandwidth: "",
      router_ip: "",
      wan_ip: [],
      contact_info: "",
      customer_partner:"",
      send_email:"",
      user_email:"",
      user_phone:"",
      user_contact_person:"",
      isp_phone:"",
      isp_email:"",
      isp_cust_name:"",
      isp_contact_person:"",
      options:null
    };
    const activeModal = this.modalService.open(EditAddRouterComponent, { size: 'xl', backdrop: 'static' })
    activeModal.componentInstance.EditrouterInfo = this.EditRouter_data;
    activeModal.result.then(res => {
      if (res != false) {
        this.getRouter_infs();
      }
    });

  }

  EditRouter(event: any) {
    this.EditRouter_data = event;
    const activeModal = this.modalService.open(EditRoutersComponent, { size: 'xl', backdrop: 'static' });
    activeModal.componentInstance.EditrouterInfo = this.EditRouter_data;
    activeModal.result.then(res => {
      if (res !== false) {
        this.getRouter_infs();
      }
    });
  }
  

  DeleteRouter(event: any) {
    this.EditRouter_data = event
    const activeModal = this.modalService.open(DeleteRouterdataComponent , { size: 'sm', backdrop: 'static' }) 
    activeModal.componentInstance.EditrouterInfo = this.EditRouter_data
    activeModal.result.then(res => {
      if (res != false) {
        this.getRouter_infs()
      }
    })
  }

   getRouter_infs() {
    this.dawass = [];
    this.deviceService.getAllDevices().subscribe(
      (data: { devices: DeviceInfo[], routerInfo: router_info[] }) => {
        if (Array.isArray(data.routerInfo)) {
          data.routerInfo.forEach(result => {
            const routerData = {
              isp_name: result.isp_name,
              circuit_id: result.circuit_id,
              bandwidth: result.bandwidth ,
              device_id: result.device_id,
              router_ip: result.router_ip,
              wan_ip: result.wan_ip,
              contact_info: result.contact_info,
              customer_partner:result.customer_partner,
              send_email: result.send_email,
              user_email:result.user_email,
              user_phone:result.user_phone,
              user_contact_person:result.user_contact_person,
              isp_phone:result.isp_phone,
              isp_email:result.isp_email,
              isp_cust_name:result.isp_cust_name,
              isp_contact_person:result.isp_contact_person,
              options:result.options
            };
            this.dawass.push(routerData);
          });
          const filteredArray = this.dawass.filter(item => item.device_id === this.device_id);
          this.source.load(filteredArray);
        } else {
          console.error("routerInfo is not an array:", data.routerInfo);
        }
      },
      (error) => {
        console.error("Error occurred while retrieving router info:", error);
      }
    );
  }

  toggleAlertRule1(events:boolean){
    this.hasenable=events
    this.submitted = false;
   }
 

  ngOnDestroy() {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }

}
