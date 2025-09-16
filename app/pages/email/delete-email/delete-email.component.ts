import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { NbThemeService } from '@nebular/theme';
import { NbToastrService } from '@nebular/theme';
import { EmailService } from '../email.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmailData } from '../emailData';

@Component({
  selector: 'delete-user',
  templateUrl: './delete-email.component.html',
  styleUrls: ['./delete-email.component.scss']
})
export class DeleteEmailComponent implements OnInit, OnDestroy {
  @Input() public user: EmailData;
  isDark = false;
  themeSub: any;
  loading = false;

  constructor(private activeModal: NgbActiveModal, private userService: EmailService, private toastrService: NbToastrService, private themeService: NbThemeService) { }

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
    this.userService.deleteUsers(this.user.id).subscribe(resp => {
      if (resp.status == 200 || resp.status == 201) {
        this.toastrService.success("", "User successfully deleted!", { icon: "person-delete-outline", destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
        this.activeModal.close(this.user);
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
