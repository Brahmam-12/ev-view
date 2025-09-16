import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { NbThemeService } from '@nebular/theme';
import { NbToastrService } from '@nebular/theme';
import { SmsService } from '../sms-config.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SmsData } from '../smsData';

@Component({
  selector: 'delete-sms-config',
  templateUrl: './delete-sms-config.component.html',
  styleUrls: ['./delete-sms-config.component.scss']
})
export class DeleteSmsConfigComponent implements OnInit {
  @Input() public data: SmsData;
  isDark = false;
  themeSub: any;
  loading = false;

  constructor(private activeModal: NgbActiveModal, private userService: SmsService, private toastrService: NbToastrService, private themeService: NbThemeService) { }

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
    this.userService.deleteSmsConfig(this.data.id).subscribe(resp => {
      if (resp.status == 200 || resp.status == 201) {
        this.toastrService.success("", "Configuration successfully deleted!", { icon: "person-delete-outline", destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
        this.activeModal.close(this.data);
      }
    }, err => {
      this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: "person-delete-outline", destroyByClick: true, duration: 5000, limit: 3 });
      this.loading = false;
      this.activeModal.close(false);
    });
  }

  cancel() {
    this.activeModal.close(false);
  }

  ngOnDestroy() {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
