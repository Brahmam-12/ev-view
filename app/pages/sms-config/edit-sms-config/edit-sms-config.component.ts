import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { NbThemeService, NbToastrService } from '@nebular/theme';
import { SmsService } from '../sms-config.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SmsData } from '../smsData';
import { LocalS } from '../../../auth/utils/Locstorage';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'edit-sms-config',
  templateUrl: './edit-sms-config.component.html',
  styleUrls: ['./edit-sms-config.component.scss']
})
export class EditSmsConfigComponent implements OnInit {

  @Input() public data: SmsData;
  @Input() public canEditRole: boolean;
  types = [{ name: 'Global', value: 'Global' }, { name: 'User', value: 'User' }];
  confirmpassword = "";
  loading = false;
  themeSub: any;
  isDark: boolean;
  submitClicked = false;
  validForm = false;
  test;

  constructor(private activeModal: NgbActiveModal, private smsService: SmsService, private toastrService: NbToastrService, private themeService: NbThemeService) { }

  ngOnInit() {
    this.test = this.data.status
    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });

  }

  onPhoneNumInput(event) {
    this.submitClicked = false;
    // allow numeric, num pad, backspace, plus, dash
    if ((event.keyCode >= 48 && event.keyCode <= 57) || (event.keyCode >= 96 && event.keyCode <= 105) || event.keyCode == 8 || event.keyCode == 107 || event.keyCode == 189) {
      return true;
    } else {
      return false;
    }
  }

  validateInput() {
    if (this.data.accountSid == null || this.data.accountSid == "") {
      return false;
    }
    if (this.data.tokenid == null || this.data.tokenid == "") {
      return false;
    }

    if (this.data.from_phone == null || this.data.from_phone == "") {
      return false;
    }
    if (this.data.status == null) {
      return false;
    }
    return true;
  }

  submit(form: NgForm) {
    this.submitClicked = true;
    this.validForm = false;
    if (form.invalid) {
      return;
    }
    this.validForm = true;
    this.loading = true;
    if (!this.validateInput()) {
      this.loading = false;
      return false;
    }
    this.data.status = JSON.parse(this.test)
    this.smsService.updateSmsConfig(this.data, this.data.id).subscribe(resp => {
      if (resp.status == 200 || resp.status == 201) {
        this.toastrService.success("", "Configuration successfully edited!", { icon: "person-outline", destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
        this.activeModal.close(this.data);
      }
    }, err => {
        this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: "person-outline", destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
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
