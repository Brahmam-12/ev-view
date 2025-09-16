import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { LocalDataSource } from 'ng2-smart-table';
import { SiemAlertsService } from '../siem-alerts.service';
import { NbThemeService, NbToastrService } from '@nebular/theme';

@Component({
  selector: 'siem-agent-details',
  templateUrl: './siem-agent-details.component.html',
  styleUrls: ['./siem-agent-details.component.scss']
})
export class SiemAgentDetailsComponent implements OnInit {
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
  agentStateDetails:LocalDataSource;
  activeAgents: LocalDataSource;
  inactiveAgents: LocalDataSource;

  settings = {
    columns: {
      agent_name: {
        title: 'Name',
      },
      agent_ip: {
        title: 'IP',
      },
      agent_group: {
        title: 'Group',
      },
      agent_status: {
        title: 'Status',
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

  constructor(private activeModal: NgbActiveModal, private siemService: SiemAlertsService, private toastrService: NbToastrService, private themeService: NbThemeService) {
    this.activeAgents = new LocalDataSource();
    this.inactiveAgents = new LocalDataSource();
    this.agentStateDetails = new LocalDataSource();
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
