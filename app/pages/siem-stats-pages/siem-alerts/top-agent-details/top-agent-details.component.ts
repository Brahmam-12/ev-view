import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { SiemAlertsService } from '../siem-alerts.service';
import { SiemAlertsData } from '../siem-alerts-data';
import { LocalDataSource } from 'ng2-smart-table';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NbThemeService, NbToastrService } from '@nebular/theme';

@Component({
  selector: 'top-agent-details',
  templateUrl: './top-agent-details.component.html',
  styleUrls: ['./top-agent-details.component.scss']
})
export class TopAgentDetailsComponent implements OnInit {
  @Input() public details;
  loading = false;
  themeSub: any;
  isDark: boolean;
  siemTable = [];
  source: LocalDataSource
  constructor(private siemalertservice: SiemAlertsService,private themeService:NbThemeService,private activeModal: NgbActiveModal) { 
    
  }
  settings = {
    columns: {
      salert_time: {
        title: 'Time',
      },
      alert_agent: {
        title: 'Agent Name',
      },
      alert_description: {
        title: 'Description',
      },
      alert_level: {
        title: 'Level',
      },
      alert_rule: {
        title: 'Rule ID',
      },
    },
    mode: "external",
    actions: {
      add: false,
      edit: false,
      delete: false,
    },
    pager: {
      display:false
    },
    noDataMessage: ""
  };

  ngOnInit(): void {
    //this.getAlerts()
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
