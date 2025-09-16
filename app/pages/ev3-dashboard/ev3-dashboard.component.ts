
import { Component, OnInit, OnDestroy } from '@angular/core';
import { LocalS } from '../../auth/utils/Locstorage';
import { interval } from 'rxjs';
import { Router } from '@angular/router';
import { timePeriods } from '../siem-stats-pages/siem-alerts/timePeriods';
import { LiveMonitoringService } from '../live-monitoring/live-monitoring.service';
import { AnalyticsService } from '../analytics/analytics.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AgentData } from './agentData';
import { SiemAlertsService } from '../siem-stats-pages/siem-alerts/siem-alerts.service';
import { SiemAlertsData } from '../siem-stats-pages/siem-alerts/siem-alerts-data';
import { LocalDataSource } from 'ng2-smart-table';
import { LinkViewComponent } from './link/link-view.component';
import { AlertsService } from '../alerts/alerts.service';
import { DeviceInfo } from '../devices/deviceInfo';
import { AgentDetailsData } from '../agent-details/agentDetailsData';
import { AgentDetailsPopupComponent } from './agent-details-popup/agent-details-popup.component';

@Component({
  selector: 'ev3-dashboard',
  templateUrl: './ev3-dashboard.component.html',
  styleUrls: ['./ev3-dashboard.component.scss'],
  providers: [LocalS]
})
export class Ev3DashboardComponent implements OnInit, OnDestroy {
  colorPalette = ["#00D6C9", "#FF9434"];
  enabledAlert: any;
  agentname = [];
  disconnectedCount = 0
  agents = []
  devices = [];
  selectedCustomer = null;
  totalAlertCountData: any;
  highLevel = []
  from: any;
  to: any;
  mediumLevel = []
  lowLevel = []
  totalAlert: number
  totalAlertCount = 0
  ignorable = []
  loading6 = false;
  timeIntervals = timePeriods;
  selectedItem = this.timeIntervals[0].value;
  selectedCustomerID = '';
  alerts_gt12: number;
  alerts_9to12: number;
  alerts_5to8: number;
  alerts_0to4: number;
  Allagent = [];
  activeCount = 0
  siem_start_time: any
  siem_end_time: any;
  alertAgentNames = []
  isDark = false;
  themeSub: any;
  alertsCountToggle1 = false
  timeFormat: any
  time: any
  alertDetails = []
  alertDetails1 = []

  devicesUp = [];
  devicesDown = [];
  disableDevices = [];
  devUp: number;
  devDown: number;
  devDisable: number;
  currentDevUp: number;
  currentDevDown: number;
  currentDevDisable: number;
  refresh: any;
  enabledDevice = false;
  loading = false;
  currentUpDevices = [];
  currentDownDevices = [];
  currentDisableDevices = [];
  currentAllDevices = [];
  selectedDevice = null;
  agentsToggle = true;
  alertsCountToggle = false;

  criticalAlerts = [];
  currentCriticalAlerts = [];
  loading4 = false;
  sub3: any;

  from_level = null;
  to_level = null;

  settings = {
    columns: {
      alert_time: {
        title: 'Time',
        // width: '5px'
      },
      siem_alert_agent_location: {
        title: 'Location',
        // width: '8px'
      },
      alert_agent: {
        title: 'Agent',
        //width: '11%',
        cellClass: 'custom-name-cell',
        type: 'custom',
        renderComponent: LinkViewComponent
      },
      siem_alert_agent_id: {
        title: 'ID',
        //width: '5px'
      },
      alert_description: {
        title: 'Description',
        // width: '20%'
      },
      alert_rule: {
        title: 'Rule',
        // width: '8px'
      },
      alert_level: {
        title: 'Level',
        //width: '5px'
      },
      siem_alert_agent_ip: {
        title: 'IP',
        //width: '8px'
      },
    },
    mode: 'external',
    actions: {
      add: false,
      delete: false,
      edit: false,
      position: 'right',
      custom: [
        {
          name: 'sendText',
          title: '<i class="nb-email"></i>',
          width: '2%', // Adjust the width as needed
        },
      ],
      columnTitle: 'Incident Response', // Header text for the action column
    },

    pager: {
      display: false
    },
    noDataMessage: '',



  };

  settings1 = {
    columns: {
      alert_time: {
        title: 'Time',
        width: '10%'
      },
      siem_alert_agent_location: {
        title: 'Location',
        width: '10%'
      },
      alert_agent: {
        title: 'Agent',
        width: '11%',

      },
      siem_alert_agent_id: {
        title: 'ID',
        width: '6%'
      },
      alert_description: {
        title: 'Description',
        width: '34%'
      },
      alert_rule: {
        title: 'Rule',
        width: '7%'
      },
      alert_level: {
        title: 'Level',
        width: '1%'
      },
      siem_alert_agent_ip: {
        title: 'IP',
        width: '8%'
      },

    },
    mode: "external",
    actions: {
      add: false,
      delete: false,
      edit: false
    },
    pager: {
      display: false
    },
    noDataMessage: ""
  };

  source: LocalDataSource;
  source1: LocalDataSource;

  constructor(private modalService: NgbModal, private liveMonitorService: LiveMonitoringService, private alertService: AlertsService, private siemalertservice: SiemAlertsService, private router: Router, private analyticsService: AnalyticsService/*, private themeService: NbThemeService*/, private local: LocalS) {
    this.source = new LocalDataSource();
    this.source1 = new LocalDataSource();
  }

  navigateToAgentDetails(from: string, to: string, selectedCustomer: string, selectedDevice: string): void {
    this.from_level = from;
    this.to_level = to;
    this.alertDetails = []
    this.alertDetails1 = []
    this.agentsToggle = false;
    this.alertsCountToggle = true;
    this.alertsCountToggle1 = false;
    this.liveMonitorService.getDashboardAlertDetails(from, to, selectedCustomer, this.selectedDevice).subscribe((data: SiemAlertsData[]) => {
      data.forEach(result => {
        //const customer = this.customers.find(customer =>customer.id === result.siem_alert_customer_id)
        this.alertDetails.push({
          name: "TopOutboundApplication", alert_time: result.alert_time, siem_alert_agent_location: result.siem_alert_agent_location, alert_agent: result.alert_agent, siem_alert_agent_id: result.siem_alert_agent_id,
          alert_description: result.alert_description, alert_rule: result.alert_rule, alert_level: result.alert_level, siem_alert_agent_ip: result.siem_alert_agent_ip
        });

      })
      this.source.load(this.alertDetails)
    })
  }

  navigate(selectedCustomer, selectedDevice) {
    this.alertDetails = []
    this.agentsToggle = false;
    this.alertsCountToggle = true;
    this.alertsCountToggle1 = false;
    this.liveMonitorService.getDashboardAlertDetails1(selectedCustomer, selectedDevice).subscribe((data: SiemAlertsData[]) => {
      data.forEach(result => {
        console.log(typeof result.alert_level, '223')
        this.alertDetails.push({
          name: "TopOutboundApplication", alert_time: result.alert_time, siem_alert_agent_location: result.siem_alert_agent_location, alert_agent: result.alert_agent, siem_alert_agent_id: result.siem_alert_agent_id,
          alert_description: result.alert_description, alert_rule: result.alert_rule, alert_level: result.alert_level, siem_alert_agent_ip: result.siem_alert_agent_ip
        });

      })
      this.source.load(this.alertDetails)
      //console.log(this.alertDetails,'235')
    })
  }

  navigateToAgents() {
    this.agentsToggle = true;
    this.alertsCountToggle = false;
    this.alertsCountToggle1 = false;
  }

  ngOnInit() {
    if (this.isLogin()) {
      this.timeFormat = LocalS.getCurrentTime()
      this.time = this.analyticsService.currentTime.subscribe((value: string) => {
        if (value != null) {
          this.timeFormat = value;
          this.reloadCurrentPage();
        }
      })
      this.selectedCustomer = LocalS.getCID();
      this.getDevices();
      //this.getData(this.selectedCustomer,this.selectedDevice)
      this.getAlert(this.selectedCustomer, this.selectedDevice, this.selectedItem);
      this.enabledAlert = JSON.parse(LocalS.getAlertValue());
      this.extractObject([]);


      // this.refresh = interval(45000).subscribe(x => {
      //   this.getData(this.selectedCustomer,this.selectedDevice);
      //   this.getTotalAlertCount(this.selectedCustomer,this.selectedDevice)
      // });


      this.sub3 = interval(60000).subscribe(x => {

        this.getAlert(this.selectedCustomer, this.selectedDevice, this.selectedItem);
        this.getTotalAlertCount(this.selectedCustomer, this.selectedDevice)
      });

    }
  }


  getDevices() {
    this.devices = [];
    this.alertService.getAllDevices().subscribe((data: DeviceInfo[]) => {
      console.log(data)
      data.forEach(result => {
        this.devices = [...this.devices, { name: result.device_name, id: result.device_id }];
        this.selectedDevice = this.devices[0].id;
        //this.getTotalAlertCount(this.selectedCustomer,this.selectedDevice)
      });
      this.getData(this.selectedCustomer, this.selectedDevice)
    });
  }



  onUserRowSelect($event) {

    if ($event.data.alert_level <= 3) {
      this.from = '0'
      this.to = '3'
    } else if ($event.data.alert_level > 3 && $event.data.alert_level <= 7) {
      this.from = '4'
      this.to = '7'
    } else if ($event.data.alert_level > 7 && $event.data.alert_level <= 12) {
      this.from = '8'
      this.to = '12'
    } else {
      this.from = '12'
      this.to = 'above'
    }
    this.getAgentAlert(this.from, this.to, this.selectedCustomer, $event.data.alert_agent, this.selectedDevice)

  }

  getAgentAlert(from, to, customer, agentName, selectedDevice) {
    this.alertDetails1 = []
    this.agentsToggle = false;
    this.alertsCountToggle = false;
    this.alertsCountToggle1 = true;
    console.log(from, to, this.selectedCustomer, agentName,)
    this.liveMonitorService.getDashboardAlertDetailsByAgents(from, to, this.selectedCustomer, agentName, selectedDevice).subscribe((data: SiemAlertsData[]) => {
      data.forEach(result => {
        //const customer = this.customers.find(customer =>customer.id === result.siem_alert_customer_id)
        this.alertDetails1.push({
          alert_time: result.alert_time, siem_alert_agent_location: result.siem_alert_agent_location, alert_agent: result.alert_agent, siem_alert_agent_id: result.siem_alert_agent_id,
          alert_description: result.alert_description, alert_rule: result.alert_rule, alert_level: String(result.alert_level), siem_alert_agent_ip: result.siem_alert_agent_ip
        });
      })

      this.source1.load(this.alertDetails1)
    })
  }



  onCustomAction(event) {
    const agentData = [];
    const { siem_alert_agent_id, siem_alert_agent_ip, alert_agent, alert_description, alert_level } = event.data;

    this.liveMonitorService.getAgentsDetailsById(siem_alert_agent_id, siem_alert_agent_ip, alert_agent)
      .subscribe((data: AgentDetailsData[]) => {
        data.forEach(result => {
          agentData.push(result);
        });
        this.liveMonitorService.getAgentAdminEmail(agentData[0].siem_agent_device_id).subscribe((result: any) => {
          if (result.length > 0) {
            agentData[0]["alert_description"] = alert_description;
            agentData[0]["alert_level"] = alert_level;
            agentData[0]["admin_email"] = result[0].data.email;
            agentData[0]["admin_phone"] = result[0].data.phone;
          }
          const activeModal = this.modalService.open(AgentDetailsPopupComponent, { size: 'md', backdrop: 'static' });
          activeModal.componentInstance.agentData = agentData[0];

          activeModal.result.then(res => {
            if (res !== false) {
              // Handle modal result if needed
            }
          });
        })
      });
  }

  getData(selectedCustomer, selectedDevice) {
    if (selectedCustomer == 0) {
      // this.highLevel = [];
      // this.lowLevel = [];
      // this.mediumLevel = []
      // this.ignorable = []
      // this.loading = true;
      // this.liveMonitorService.getAllAgents().subscribe((data: AgentData[]) => {
      //   data.forEach(result => {
      //     this.agentname = [...this.agentname, { name: result.siem_alert_agent_name, id: result.siem_alert_agent_id }];
      //     if (result.siem_alert_rule_level > '12') {
      //       this.highLevel.push({ agent_name: result.siem_alert_agent_name, alert_level: result.siem_alert_rule_level, alert_count: "Count - " + result.alert_count + "|Level - " + result.siem_alert_rule_level });
      //     } else if (result.siem_alert_rule_level >= '8' && result.siem_alert_rule_level < '12') {
      //       this.mediumLevel.push({ agent_name: result.siem_alert_agent_name, alert_level: result.siem_alert_rule_level, alert_count: "Count - " + result.alert_count + "|Level - " + result.siem_alert_rule_level })
      //     } else if (result.siem_alert_rule_level >= '4' && result.siem_alert_rule_level < '8') {
      //       this.lowLevel.push({ agent_name: result.siem_alert_agent_name, alert_level: result.siem_alert_rule_level, alert_count: "Count - " + result.alert_count + "|Level - " + result.siem_alert_rule_level })
      //     } else if (result.siem_alert_rule_level >= '0' && result.siem_alert_rule_level < '4') {
      //       this.ignorable.push({ agent_name: result.siem_alert_agent_name, alert_level: result.siem_alert_rule_level, alert_count: "Count - " + result.alert_count + "|Level - " + result.siem_alert_rule_level })
      //     }
      //     this.alerts_gt12 = this.highLevel.length
      //     this.alerts_9to12 = this.mediumLevel.length
      //     this.alerts_5to8 = this.lowLevel.length
      //     this.alerts_0to4 = this.ignorable.length
      //   });
      //   this.totalAlert = data.length
      //   this.loading = false;
      // });
    }
    else {
      this.highLevel = [];
      this.lowLevel = [];
      this.mediumLevel = []
      this.ignorable = []
      this.loading = true;
      this.liveMonitorService.getAgentsById(selectedCustomer, selectedDevice).subscribe((data: AgentData[]) => {
        console.log(data, '371')
        data.forEach(result => {
          // this.totalAlertCount += Number(result.alert_count);

          if (result.siem_alert_rule_level >= '12') {
            this.highLevel.push({ agent_name: result.siem_alert_agent_name, alert_level: result.siem_alert_rule_level, });

          } else if (result.siem_alert_rule_level >= '8' && result.siem_alert_rule_level <= '11') {
            this.mediumLevel.push({ agent_name: result.siem_alert_agent_name, alert_level: result.siem_alert_rule_level, })

          } else if (result.siem_alert_rule_level >= '4' && result.siem_alert_rule_level <= '7') {
            this.lowLevel.push({ agent_name: result.siem_alert_agent_name, alert_level: result.siem_alert_rule_level, })

          } else {
            this.ignorable.push({ agent_name: result.siem_alert_agent_name, alert_level: result.siem_alert_rule_level, })

          }
          //  this.totalAlertCountData = this.totalAlertCount

        });
        this.totalAlert = data.length
        this.loading = false;
      });
    }
    this.totalAlertCount = 0
    this.getTotalAlertCount(this.selectedCustomer, this.selectedDevice)
    this.getAgentStatus(this.selectedCustomer, this.selectedDevice)
    this.getAlert(this.selectedCustomer, this.selectedDevice, this.selectedItem)
  }

  getAlertOutline(level: number): string {

    if (level >= 1 && level <= 3) {
      return 'alert-green';
    } else if (level >= 4 && level <= 7) {
      return 'alert-purple';
    } else if (level >= 8 && level <= 11) {
      return 'alert-orange';
    } else {
      return 'alert-red';
    }
  }

  getAgentStatus(selectedCustomer, selectedDevice) {
    this.siemalertservice.getAgentDetails(selectedCustomer, selectedDevice).subscribe((data: any) => {
      console.log(data, "datacount")
      this.agents = data;
      this.activeCount = 0;
      this.disconnectedCount = 0;


      this.agents.forEach(agent => {
        if (agent.siem_agent_status === "active") {
          this.activeCount++;
        } else if (agent.siem_agent_status === "disconnected") {
          this.disconnectedCount++;
        }
      });
      console.log(this.activeCount, this.disconnectedCount, "activeCount, disconnectedCount")
    });

  }

  getAlert(selectedCustomer, selectedDevice, interval) {
    this.criticalAlerts = [];
    this.loading4 = true;
    this.liveMonitorService.getDashboardCriticalAlertDetails1(selectedCustomer, selectedDevice, interval).subscribe((data: SiemAlertsData[]) => {
      data.forEach(result => {

        let date = this.local.time_format(result.alert_time, this.timeFormat)
        let tempData = "";
        tempData += result.alert_agent + "|" + result.siem_alert_agent_id + "|Level - " + result.alert_level + "|" + result.siem_alert_agent_location
        this.criticalAlerts.push({ time: date, data: tempData, alert_level: result.alert_level });
      });
      this.currentCriticalAlerts = this.criticalAlerts;
      this.loading4 = false;
    })

  }

  getTotalAlertCount(selectedCustomer, selectedDevice) {
    this.alerts_gt12 = 0;
    this.alerts_9to12 = 0;
    this.alerts_5to8 = 0;
    this.alerts_0to4 = 0;

    // Calculate the sum of all alert counts
    this.totalAlertCount = 0;
    this.liveMonitorService.getTotalAlertCount(selectedCustomer, selectedDevice).subscribe((data) => {
      // {alert_count_0_to_3: '38', alert_count_4_to_7: '3', alert_count_8_to_11: '1', alert_count_12_to_0: '0'}
      this.alerts_gt12 = Number(data[0].alert_count_12_to_0);
      this.alerts_9to12 = Number(data[0].alert_count_8_to_11);
      this.alerts_5to8 = Number(data[0].alert_count_4_to_7);
      this.alerts_0to4 = Number(data[0].alert_count_0_to_3);

      // Calculate the sum of all alert counts
      this.totalAlertCount = this.alerts_gt12 + this.alerts_9to12 + this.alerts_5to8 + this.alerts_0to4;
      console.log(this.totalAlertCount, '426')
    });

  }



  isLogin(): boolean {
    let result = LocalS.getToken() != null ? true : false;
    return result;
  }

  toggleAlertRule(event: boolean) {
    this.enabledDevice = event;
    if (this.enabledDevice) {
      //this.updateDeviceStatus()
    } else {

    }
  }

  cancel() {
    //this.activeModal.close(false);
  }

  toggleAlert(event: boolean) {
    this.enabledAlert = event;
    LocalS.isAlertEnabled(JSON.stringify(this.enabledAlert));
  }

  extractObject(array: any) {
    let getAlertDetails = [];
    for (var i = 0; i < array.length; i++) {
      getAlertDetails.push({ stats_name: array[i].stats_name, device_name: array[i].device_name });
    }
    return getAlertDetails;
  }

  reloadCurrentPage() {
    window.location.reload()
  }

  getDeviceInfo(deviceID) {
    this.analyticsService.currentDevice.next(deviceID);
    this.router.navigate(["/pages/analytics"]);
  }

  ngOnDestroy() {
    if (this.refresh != undefined)
      this.refresh.unsubscribe();
    if (this.sub3 != undefined)
      this.sub3.unsubscribe();

  }


}

