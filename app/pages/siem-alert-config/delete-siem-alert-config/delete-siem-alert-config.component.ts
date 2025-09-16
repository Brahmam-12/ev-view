import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NbToastrService, NbThemeService } from '@nebular/theme';
import { AlertsService } from '../../alerts/alerts.service';
import { AlertData } from '../alertData';

@Component({
  selector: 'delete-siem-alert-config',
  templateUrl: './delete-siem-alert-config.component.html',
  styleUrls: ['./delete-siem-alert-config.component.scss']
})
export class DeleteSiemAlertConfigComponent implements OnInit {
  @Input() public alertData: AlertData;
  okCodes = [200, 201, 202];
  isDark = false;
  themeSub: any;
  loading = false;

  constructor(private activeModal: NgbActiveModal, private alertService: AlertsService, private toastrService: NbToastrService, private themeService: NbThemeService) { }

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
    this.alertService.deleteAlertData(this.alertData).subscribe(resp => {
      if (this.okCodes.includes(resp.status)) {
        this.toastrService.success("", "Alert Rule Deleted Successfully", { icon: "trash-2-outline", destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
        this.activeModal.close(this.alertData);
      }
    }, err => {
        this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: "trash-2-outline", destroyByClick: true, duration: 5000, limit: 3 });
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
