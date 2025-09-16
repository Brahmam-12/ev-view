import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NbToastrService, NbThemeService } from '@nebular/theme';
import { DevicesService } from '../devices.service';
import { DeviceInfo } from '../deviceInfo';

@Component({
  selector: 'add-device',
  templateUrl: './add-device.component.html',
  styleUrls: ['./add-device.component.scss'],
})
export class AddDeviceComponent implements OnInit, OnDestroy {
  @Input() public devInfo: DeviceInfo;
  submitted = false;
  okCodes = [200, 201, 202];
  isDark = false;
  themeSub: any;
  loading = false;

  constructor(private activeModal: NgbActiveModal, private deviceService: DevicesService, private toastrService: NbToastrService, private themeService: NbThemeService) { }

  ngOnInit() {
    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
  }

  validateInput(): boolean {
    if (this.devInfo.device_name == null || this.devInfo.device_name.trim() == "") {
      return false;
    }
    if (this.devInfo.api_key == null || this.devInfo.api_key.trim() == "") {
      return false;
    }
    if (this.devInfo.device_id == null ||this.devInfo.device_id.trim() == "") {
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
    if (this.devInfo.license_info == null || this.devInfo.license_info.trim() == "") {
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

  // customerChange(customer) {
  //   this.devInfo.customer_id = customer.id;
  //   this.devInfo.customer_name = customer.name;
  // }

  submit() {
    this.submitted = true;
    this.loading = true;
    if (!this.validateInput()) {
      this.loading = false;
      return false;
    }

    // this.deviceService.addDevice(this.devInfo).subscribe(resp => {
    //   if (this.okCodes.includes(resp.status)) {
    //     this.toastrService.success("", "Device successfully added!", { icon: "plus-outline", destroyByClick: true, duration: 5000, limit: 3 });
    //     this.loading = false;
    //     this.activeModal.close(this.devInfo);
    //   }
    // }, err => {
    //     this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: "plus-outline", destroyByClick: true, duration: 5000, limit: 3 });
    //   this.loading = false;
    // });
  }

  cancel() {
    this.activeModal.close(false);
  }

  ngOnDestroy() {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
