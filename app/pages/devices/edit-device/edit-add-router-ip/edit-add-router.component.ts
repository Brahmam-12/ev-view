import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NbToastrService, NbThemeService } from '@nebular/theme';
import { router_info } from '../../router_Info';
import { DevicesService } from '../../devices.service';

@Component({
  selector: 'edit-add-router',
  templateUrl: './edit-add-router.component.html',
  styleUrls: ['./edit-add-router.component.scss'],
})
export class EditAddRouterComponent implements OnInit, OnDestroy {


  @Input() public selectedCustomer: string;
  @Input() public EditrouterInfo: router_info;
  
  submitted = false;
  okCodes = [200, 201, 202];
  isDark = false;
  themeSub: any;
  loading = false;
  options= [ {
    name: "AT&T",
    value: 0,
  },
  {
    name: "Comcast",
    value: 1,
  },]
  device_id:any;
  isFormValid = false;
  validIPAddresses: any[];
  selectedItem = this.options[0].value;

  constructor(private themeService: NbThemeService, private customerService: DevicesService, private toastrService: NbToastrService,  private activeModal: NgbActiveModal) { }

  ngOnInit() {
    this.EditrouterInfo.isp_name = this.options[0].name
    //this.device_id = this.EditrouterInfo?.device_id;
    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
 
  };

  validateInput(): boolean {
    if (this.EditrouterInfo.router_ip == null || this.EditrouterInfo.router_ip.trim() == "") {
      return false;
    }
    return true;
  };
  

  submit() {
    this.submitted = true;
    if (!this.validateInput()) {
      this.loading = false;
      return false;
    };
    let validIPAddresses = [];
    let allIPsValid = true;
    this.EditrouterInfo.options = this.selectedItem
    if (typeof this.EditrouterInfo.wan_ip === 'string') {
      const inputString: string = this.EditrouterInfo.wan_ip;
      const inputs = inputString.split(',').map((ip) => ip.trim());
      this.EditrouterInfo.wan_ip= inputs as []
      for (let i = 0; i < inputs.length; i++) {
        const ipAddress = inputs[i];
        const pattern = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  
        if (pattern.test(ipAddress)) {
          if (ipAddress.split('.').length === 3) {
            validIPAddresses.push(ipAddress + '.0'); 
          } else {
            validIPAddresses.push(ipAddress);
          }
        } else {
          allIPsValid = false;
        }
      }
    }
  
    if (allIPsValid) {
      this.loading = true;
     this.EditrouterInfo.options = this.selectedItem
     this.customerService.addRouterInfo(this.EditrouterInfo).subscribe(
      (resp) => {
        if (this.okCodes.includes(resp.status)) {
          this.toastrService.success("", "Router successfully added!", { /* Other options */ });
          this.loading = false;
          this.activeModal.close(this.EditrouterInfo);
        }
      },
      (err) => {
        if (err.error?.error === 'Router IPs already exist') {
          this.toastrService.warning('Router IPs already exist', 'Warning', { /* Other options */ });
        } else {
          this.toastrService.danger(err.error.detail, err.status + ' ' + err.statusText, { /* Other options */ });
        }
        this.loading = false;
      }
    );
    } else {
      this.toastrService.warning('Wan IP is not in the correct format', 'Permission Denied', {
        icon: 'plus-outline',
        destroyByClick: true,
        duration: 5000,
        limit: 3,
      });
    }

  }

  cancel() {
    this.activeModal.close(false);
  }

  ngOnDestroy() {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
