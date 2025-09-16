import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NbToastrService, NbThemeService } from '@nebular/theme';
import { DevicesService } from '../devices.service';
import { DeviceInfo } from '../deviceInfo';

@Component({
  selector: 'delete-device',
  templateUrl: './delete-device.component.html',
  styleUrls: ['./delete-device.component.scss'],
})
export class DeleteDeviceComponent implements OnInit, OnDestroy {
  @Input() public devInfo: DeviceInfo;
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

  submit() {
    this.loading = true;
    // this.deviceService.deleteDevice(this.devInfo.device_id).subscribe(resp => {
    //   if (this.okCodes.includes(resp.status)) {
    //     this.toastrService.success("", "Device successfully deleted!", { icon: "trash-2-outline", destroyByClick: true, duration: 5000, limit: 3 });
    //     this.loading = false;
    //     this.activeModal.close(this.devInfo);
    //   }
    // }, err => {
    //     this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: "trash-2-outline", destroyByClick: true, duration: 5000, limit: 3 });
    //   this.loading = false;
    //   this.activeModal.close(false);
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
