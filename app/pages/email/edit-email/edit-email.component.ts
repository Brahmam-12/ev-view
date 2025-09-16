import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { NbThemeService, NbToastrService } from '@nebular/theme';
import { EmailService } from '../email.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmailData } from '../emailData';
import { LocalS } from '../../../auth/utils/Locstorage';
import { NgForm } from '@angular/forms';
import { hostname } from 'os';

@Component({
  selector: 'edit-user',
  templateUrl: './edit-email.component.html',
  styleUrls: ['./edit-email.component.scss']
})
export class EditEmailComponent implements OnInit, OnDestroy {
  @Input() public user: EmailData;
  @Input() public canEditRole: boolean;
  @Input() public allData: any[];
  emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  confirmpassword = "";
  loading = false;
  themeSub: any;
  isDark: boolean;
  submitClicked = false;
  validForm = false;
  isData=false
  hostName=[]
  constructor(private activeModal: NgbActiveModal, private emailService: EmailService, private toastrService: NbToastrService, private themeService: NbThemeService) { }

  ngOnInit() {
    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
    this.allData.map((x:any)=>{
      if(this.user.host != x.host){
        this.hostName.push(x.host)
      }   
    })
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
    if (this.user.host == null || this.user.host == "") {
      return false;
    }
    if (this.user.email == null || this.user.email == "") {
      return false;
    }
    if (this.user.password == null || this.user.password == "") {
      return false;
    }
    if (this.user.status == null) {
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
    let hostNameValue = this.hostName.lastIndexOf(this.user.host)
    if(hostNameValue == 0){
      this.toastrService.danger('',"Host Is Exists", { icon: 'person-add-outline', destroyByClick: true, duration: 5000, limit: 3 });
          this.loading = false;
    }
    else{
     // console.log(this.user)
      this.emailService.updateUsers(this.user, this.user.id).subscribe(resp => {
        if (resp.status == 200 || resp.status == 201) {
          this.toastrService.success("", "User successfully edited!", { icon: "person-outline", destroyByClick: true, duration: 5000, limit: 3 });
          this.loading = false;
          this.activeModal.close(this.user);
        }
      }, err => {
          this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: "person-outline", destroyByClick: true, duration: 5000, limit: 3 });
          this.loading = false;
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
