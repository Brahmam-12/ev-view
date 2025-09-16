import { Component, OnInit, OnDestroy } from '@angular/core';
import { NbThemeService, NbToastrService } from '@nebular/theme';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SiemAlertsService } from '../siem-alerts.service';
import { LocalDataSource } from 'ng2-smart-table';


@Component({
  selector: 'siem-alert-count-details',
  templateUrl: './siem-alert-count-details.component.html',
  styleUrls: ['./siem-alert-count-details.component.scss']
})
export class SiemAlertCountDetailsComponent implements OnInit, OnDestroy {

  colorPalette = ['#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA'];
  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  loading = false;
  themeSub: any;
  isDark: boolean;  
  alertDetails:LocalDataSource;

  settings = {
    columns: {
      alert_gentime: {
        title: 'Time',
      },
      alert_agent_name: {
        title: 'Agent Name',
      },
      alert_description: {
        title: 'Description',
      },
      alert_level: {
        title: 'Level',
      },
      alert_rule_id: {
        title: 'Rule Id',
      },
    },
    mode: "external",
    actions: {
      add: false,
      edit: false,
      delete: false,
    },
    pager: {
      //perPage: 25,
      display:false
    },
    noDataMessage: ""
  };


  constructor(private activeModal: NgbActiveModal, private siemService: SiemAlertsService, private toastrService: NbToastrService, private themeService: NbThemeService) { 
    
    // console.log(this.alertDetails);
    // this.alertDetails = new LocalDataSource();    
    // console.log(this.alertDetails)
  }

  ngOnInit(): void {
    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
  }

  cancel() {
    this.activeModal.close(false);
  }

  ngOnDestroy() {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
    this.activeModal.close(false);

  }

}
