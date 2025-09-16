import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { NbThemeService, NbToastrService } from '@nebular/theme';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SmsData } from '../smsData';
import { LocalS } from '../../../auth/utils/Locstorage';
import { FormGroup, FormControl, Validators} from '@angular/forms';
import { NgForm } from '@angular/forms';
import { SmsService } from '../sms-config.service';
//import { NbComponentStatus } from '../../../framework/theme/components/component-status';

@Component({
  selector: 'add-sms-config',
  templateUrl: './add-sms-config.component.html',
  styleUrls: ['./add-sms-config.component.scss']
})
export class AddSmsConfigComponent implements OnInit {
  @Input() public data: SmsData;
  @Input() public allData: [];
  // options = [
  //   { value: true, label: 'Custom' },
  //   { value: false, label: 'User Custom' }
  // ];
  options = [
    { value: true, label: 'Custom', checked: false },
    { value: true, label: 'User Custom'}
  ];
  ngModelValue = 'true';
  option:any;

  //statuses: NbComponentStatus[] = ['basic', 'primary', 'success', 'warning', 'danger', 'info', 'control'];
  loading = false;
  themeSub: any;
  isDark: boolean;
  submitClicked = false;
  validForm = false;
   
 
  constructor(private activeModal: NgbActiveModal, private toastrService: NbToastrService, private themeService: NbThemeService, public smsService: SmsService) { }

  ngOnInit() {
    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
  }

  // onPhoneNumInput(event) {
  //   this.submitClicked = false;
  //   // allow numeric, num pad, backspace, plus, dash
  //   if ((event.keyCode >= 48 && event.keyCode <= 57) || (event.keyCode >= 96 && event.keyCode <= 105) || event.keyCode == 8 || event.keyCode == 107 || event.keyCode == 189) {
  //     return true;
  //   } else {
  //     return false;
  //   }
  // }

  validateInput() {
   
//     if(this.data.status == false){
//            return false
//     }else{

//     if (this.data.accountSid == null || this.data.accountSid == "") {
//       return false;
//     }else{
//       console.log(this.ngModelValue)
//       this.data.status = Boolean(this.ngModelValue)
//     }
//     if (this.data.tokenid == null || this.data.tokenid == "") {
//       return false;
//     }

//     if (this.data.from_phone == null || this.data.from_phone == "") {
//       return false;
//     }
//     return true;
// }
  }

  submit(form: NgForm) {
    this.submitClicked = true;
    this.validForm = false;
    if (form.invalid) {
      return;
    }
    this.validForm = true;
    this.loading = true;
    this.data.status = JSON.parse(this.ngModelValue)
    // if (!this.validateInput()) {
    //   this.loading = false;
    //   return false;
    // }
    let emailData = JSON.stringify(this.data)
    this.smsService.addSmsConfig(this.data).subscribe(resp => {
      if (resp.status == 200 || resp.status == 201) {
        this.toastrService.success('', "Configuration Added Successfully", { icon: 'person-add-outline', destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
        this.activeModal.close(this.data);
      }
    }, err => {
      this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: 'person-add-outline', destroyByClick: true, duration: 5000, limit: 3 });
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
