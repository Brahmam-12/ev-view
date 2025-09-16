import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { NbThemeService, NbToastrService } from '@nebular/theme';
import { UsersApiService } from '../users.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { UserData } from '../userData';
import { LocalS } from '../../../auth/utils/Locstorage';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.scss']
})
export class EditUserComponent implements OnInit, OnDestroy {
  @Input() public user: UserData;
  @Input() public canEditRole: boolean;
  roles = [{ name: 'Admin', value: 0 }, { name: 'User', value: 1 }];
  emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  confirmpassword = "";
  loading = false;
  themeSub: any;
  isDark: boolean;
  submitClicked = false;
  validForm = false;

  constructor(private activeModal: NgbActiveModal, private userService: UsersApiService, private toastrService: NbToastrService, private themeService: NbThemeService) { }

  ngOnInit() {
    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });

    this.user.password = "";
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
    if (this.user.username == null || this.user.username == "") {
      return false;
    }

    if (this.user.password == null || this.user.password == "" || this.user.password.trim().length < 4) {
      return false;
    }

    if (this.confirmpassword == null || this.confirmpassword == "" || this.confirmpassword.trim().length < 4) {
      return false;
    }

    if (this.user.password != this.confirmpassword) {
      this.toastrService.warning('', "Passwords do not match!", { icon: 'alert-circle-outline', destroyByClick: true, duration: 5000, limit: 3 });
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

    this.user.password = LocalS.getEncPwd(this.user.password);

    this.userService.updateUsers(this.user, this.user.id).subscribe(resp => {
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

  cancel() {
    this.activeModal.close(false);
  }

  ngOnDestroy() {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
