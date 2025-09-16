import { OnInit, Component } from "@angular/core";

import { LocalDataSource } from "ng2-smart-table";

import { NgbModal } from "@ng-bootstrap/ng-bootstrap";

import { NbToastrService } from '@nebular/theme';

import { NgForm } from '@angular/forms';

import { Role } from "../../auth/models";

import { LocalS } from '../../auth/utils/Locstorage';

import { AlertsService } from './alerts.service';

import { AlertInfo } from './alertInfo';

import { AddAlertComponent } from './add-alert/add-alert.component';

import { EditAlertComponent } from './edit-alert/edit-alert.component';

import { DeleteAlertComponent } from './delete-alert/delete-alert.component';

import { AlertRule } from './alertRule';



@Component({

  selector: 'alerts',

  templateUrl: './alerts.component.html',

  styleUrls: ['./alerts.component.scss']

})

export class AlertsComponent implements OnInit {

  alertRule: AlertRule;

  source: LocalDataSource;

  alerts = [];

  loading = false;

  isAdmin = false;



  alertTriggers = {

    'device_route_overlay_status': "Device Route Overlay Status",
    
    'device_status': "Device Status",
    
    'isp_status': "ISP Status",
    'line_failover_status': "Line Failover Status",
    'router_status': "Router Status",

    'bw_download': "Interface Bandwidth Download",

    'bw_upload': "Interface Bandwidth Upload",

    'interface_stats_latency': "Interface Latency",

    'interface_stats_jitter': "Interface Jitter",

    'interface_stats_pktloss': "Interface Packet Loss",

    'ipsec_tunnel': "IPSec Tunnel Status",

    'bgp_stats': "BGP Status",

    'tunnel': "MPSec Overlay Status",

    'tunnel_stats_latency': "MPSec Overlay Latency",

    'tunnel_stats_jitter': "MPSec Overlay Jitter",

    'tunnel_stats_pktloss_in': "MPSec Overlay Packet Loss In",

    'tunnel_stats_pktloss_out': "MPSec Overlay Packet Loss Out",

    'wan_data_rate_stats_inbound': "WAN Data Rate Inbound",

    'wan_data_rate_stats_outbound': "WAN Data Rate Outbound",

    'cpu_used_percent': "CPU Utilization",

    'memory_used_percent': "Memory Utilization",

    'login_attempts' : "Login Attempts",
    
    'ospf_stats': "Ospf Status",
    'ids_stats': "IDS Stats",
    'threat_stats': "Threat Stats",
    'temp_stats': "Temperature Stats",
  };



  settings = {

    columns: {

      device_name: {

        title: 'Instance Name'

      },

      device_id: {

        title: 'Instance ID'

      },

      stats_name: {

        title: 'Alert Trigger',

        filter: false,

        valuePrepareFunction: (value) => {

          return this.alertTriggers[value];

        }

      },

      description: {

        title: 'Rule Description'

      },

      alert_level: {

        title: 'Alert Level',

        filter: false,

        sortDirection: 'asc',

        type: 'html',

        valuePrepareFunction: (value) => {

          if (value == '1')

            return '<span class="critical">CRITICAL</span>';

          else if (value == '2')

            return '<span class="major">MAJOR</span>';

          else if (value == '3')

            return '<span class="warning">WARNING</span>';

          else if (value == '4')

            return '<span>INFO</span>';

        }

      },

      alert_enabled: {

        title: 'Enabled',

        filter: false,

      },

    },

    mode: 'external',

    actions: {

      position: 'right',

    },

    add: {

      addButtonContent: '<i class="nb-plus"></i>',

    },

    edit: {

      editButtonContent: '<i class="nb-edit"></i>',

    },

    delete: {

      deleteButtonContent: '<i class="nb-trash"></i>',

    },

    pager: {

      display: true,

      perPage: 20,

    },

    noDataMessage: ""

  };



  constructor(private modalService: NgbModal, private alertService: AlertsService, private toastrService: NbToastrService) {

    this.source = new LocalDataSource();

  }



  ngOnInit() {

    this.isAdmin = this.getRole();

    //this.getContactInfo();

    this.getTable();

  }



  getRole(): boolean {

    let loginUserRole = LocalS.getRole();

    if (loginUserRole == Role.Admin) {

      return true;

    } else {

      return false;

    }

  }





  getTable() {

    this.alerts = [];

    this.loading = true;

    this.alertService.getAlertRules().subscribe((data: AlertInfo[]) => {

      data.forEach(result => {

        let temp: AlertRule = result.data;

        temp.alert_id = result._id;

        this.alerts.push(temp);

      });

      this.source.load(this.alerts);

      this.loading = false;

    });

  }



  openAddAlert() {

    if (this.isAdmin) {

      this.alertRule = { alert_enabled: false, cooldown_enabled: false, notification_enabled: false, device_id: "", option: "", operator: "", threshold: 0, consecutive_periods: 0, period: "", alert_level: "1",temp_value:0};

      const activeModal = this.modalService.open(AddAlertComponent, { size: 'xl', backdrop: 'static' });

      activeModal.componentInstance.alertRule = this.alertRule;

      activeModal.result.then(res => {

        if (res) {

          this.getTable(); // Reload table for trigger name

        }

      });

    } else {

      this.toastrService.warning("You don't have permission to Add Alert Rules", 'Permission Denied', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });

    }

  }



  openEditAlert(event) {

    if (this.isAdmin) {

      this.alertRule = event;

      const activeModal = this.modalService.open(EditAlertComponent, { size: 'lg', backdrop: 'static' });

      activeModal.componentInstance.alertRule = this.alertRule;

      activeModal.result.then(res => {

        if (res) {

          this.getTable();

        }

      });

    } else {

      this.toastrService.warning("You don't have permission to Edit Alert Rules", 'Permission Denied', { icon: 'edit-outline', destroyByClick: true, duration: 5000, limit: 3 });

    }

  }



  openDeleteAlert(event) {

    if (this.isAdmin) {

      this.alertRule = event;

      const activeModal = this.modalService.open(DeleteAlertComponent, { size: 'sm', backdrop: 'static' });

      activeModal.componentInstance.alertRule = this.alertRule;

      activeModal.result.then(res => {

        if (res) {

          this.getTable();

        }

      });

    } else {

      this.toastrService.warning("You don't have permission to Delete Alert Rules", 'Permission Denied', { icon: 'trash-2-outline', destroyByClick: true, duration: 5000, limit: 3 });

    }

  }

}

