import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { NbThemeService, NbToastrService } from '@nebular/theme';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmailData } from '../emailData';
import { LocalS } from '../../../auth/utils/Locstorage';
import { NgForm } from '@angular/forms';
import { EmailService } from '../email.service';
import * as CryptoJS from 'crypto-js';

@Component({
  selector: 'add-user',
  templateUrl: './add-email.component.html',
  styleUrls: ['./add-email.component.scss']
})
export class AddEmailComponent implements OnInit, OnDestroy {
  @Input() public user: EmailData;
  @Input() public allData: [];
  emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  confirmpassword = "";
  loading = false;
  themeSub: any;
  isDark: boolean;
  submitClicked = false;
  validForm = false;
  isData=false
  hostName=[]
  constructor(private activeModal: NgbActiveModal,  private toastrService: NbToastrService, private themeService: NbThemeService,public emailService :EmailService) { }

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

  validateInput() {
    if (this.user.email == null || this.user.email == "") {
      return false;
    }
    if (this.user.host == null || this.user.host == "") {
      return false;
    }

    if (this.user.password == null || this.user.password == "" || this.user.password.trim().length < 4) {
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
    const secretKey = 'InD23#tB#';
    this.user.password = CryptoJS.AES.encrypt(this.user.password, secretKey).toString();
    if(!this.user.secure){
      this.user.secure=false
    }
    let hostNameValue = this.hostName.lastIndexOf(this.user.host)
    if(hostNameValue == 0){
      this.toastrService.danger('',"Host Is Exists", { icon: 'person-add-outline', destroyByClick: true, duration: 5000, limit: 3 });
          this.loading = false;
          this.user.host=''
    }
    else{
      this.emailService.addUsers(this.user).subscribe(resp => {
        if (resp.status == 200 || resp.status == 201) {
          this.toastrService.success('', "User Added Successfully", { icon: 'person-add-outline', destroyByClick: true, duration: 5000, limit: 3 });
          this.loading = false;
          this.activeModal.close(this.user);
        }
      }, err => {
          this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: 'person-add-outline', destroyByClick: true, duration: 5000, limit: 3 });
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


