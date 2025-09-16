import { Component, OnInit, OnDestroy } from '@angular/core';
import { LocalS } from '../../auth/utils/Locstorage';
import { interval } from 'rxjs';
import { Router } from '@angular/router';
import { NbThemeService } from '@nebular/theme';
import { LiveMonitoringService } from './live-monitoring.service';
import { AnalyticsService } from '../analytics/analytics.service';
//import { LocalDataSource } from 'ng2-smart-table';
import { DevicesStats } from './devicesStats';
import { InterfaceStats } from './interfaceStats';
import { MPSecStats } from './mpsecStats';
import { TextAlert } from '../global-alerts/textAlerts';
import { BwUtilStats } from './bwUtilStats';
import { IPSecStats } from '../statistics/ipsec/ipsecStats';
import { DashboardData } from '../custom-dashboard/custom-dashboard';
import { CustomDashboardService } from '../custom-dashboard/custom-dashboard.service';
import { NavpopComponent } from './navpop/navpop.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'live-monitoring',
  templateUrl: './live-monitoring.component.html',
  styleUrls: ['./live-monitoring.component.scss'],
  providers:[LocalS]
})
export class LiveMonitoringComponent implements OnInit, OnDestroy {
  colorPalette = ["#00D6C9", "#FF9434"];
  isDark = false;
  themeSub: any;
  emails = [];
  dashboardData:DashboardData
  monitoring_customise = []
  timeFormat:any
  bwDevices = [];
  inboundData = [];
  outboundData = [];
  echartsInstance: any;
  sub4: any;
  mergeOption: any;
  themeOption: any;
  loading5 = false;
  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  alertTriggers = {
    'device_route_overlay_status': "Device Route Overlay Status",
    'device_status': "Device Status",
    'isp_status': "ISP Status",
    'line_failover_status':"Line Failover Status",
    'router_status': "Router Status",
    'bw_download': "Interface Bandwidth Download",
    'bw_upload': "Interface Bandwidth Upload",
    'interface_stats_latency': "Interface Latency",
    'interface_stats_jitter': "Interface Jitter",
    'interface_stats_pktloss': "Interface Packet Loss",
    'ipsec_tunnel': "IPSec Tunnel Status",
    'tunnel': "MPSec Overlay Status",
    'tunnel_stats_latency': "MPSec Overlay Latency",
    'tunnel_stats_jitter': "MPSec Overlay Jitter",
    'tunnel_stats_pktloss_in': "MPSec Overlay Packet Loss In",
    'tunnel_stats_pktloss_out': "MPSec Overlay Packet Loss Out",
    'wan_data_rate_stats_inbound': "WAN Data Rate Inbound",
    'wan_data_rate_stats_outbound': "WAN Data Rate Outbound",
    'cpu_used_percent': "CPU Utilization",
    'memory_used_percent': "Memory Utilization",
    'login_attempts':"Login Status",
    'bgp_stats':"BGP Status",
    'ospf_stats':"OSPF Status",
    "ids_stats":"IDS Status",
    'threat_stats':"Threat Status",
    'temp_stats':"Temperature Status",
  };

  devicesUp = [];
  devicesDown = [];
  disableDevices = [];
  //deviceSource: LocalDataSource;
  //devicesAll = [];
  devUp: number;
  devDown: number;
  devDisable: number;
  currentDevUp: number;
  currentDevDown: number;
  refresh: any;
  loading = false;
  currentUpDevices = [];
  currentDownDevices = [];
  currentDevDisable: number;
  currentAllDevices = [];
  currentDisableDevices = [];
  selectedDevice = null;
  time:any;
  interfaces = [];
  currentInterfaces = [];
  loading2 = false;
  sub1: any;

  tunnels = [];
  currentTunnels = [];
  loading3 = false;
  sub2: any;

  criticalAlerts = [];
  currentCriticalAlerts = [];
  loading4 = false;
  sub3: any;

  ipsecTunnels = [];
  currentIPSecTunnels = [];
  loading6 = false;
  sub5: any;

  /*deviceSettings = {
    columns: {
      device_name: {
        title: 'Name',
      },
      status: {
        title: 'Status',
        type: 'html',
        sortDirection: 'asc',
      },
    },
    mode: "external",
    actions: {
      add: false,
      delete: false,
    },
    pager: {
      perPage: 10,
    },
    noDataMessage: ""
  };*/

  /*interfaceSettings = {
    columns: {
      wanInterface: {
        title: 'WAN Interface',
      },
      outbound: {
        title: 'Outbound Rate',
        filter: false,
        valuePrepareFunction: (value) => {
          return (value / 125000) + " Mbps";
        }
      },
      inbound: {
        title: 'Inbound Rate',
        filter: false,
        valuePrepareFunction: (value) => {
          return (value / 125000) + " Mbps";
        }
      },
      timestamp: {
        title: 'Time',
      },
    },
    mode: "external",
    actions: {
      add: false,
      edit: false,
      delete: false,
    },
    pager: {
      perPage: 25,
    },
    noDataMessage: ""
  };

  mpsecSettings = {
    columns: {
      wanInterface: {
        title: 'WAN Interface',
      },
      outbound: {
        title: 'Outbound Rate',
        filter: false,
        valuePrepareFunction: (value) => {
          return (value / 125000) + " Mbps";
        }
      },
      inbound: {
        title: 'Inbound Rate',
        filter: false,
        valuePrepareFunction: (value) => {
          return (value / 125000) + " Mbps";
        }
      },
      timestamp: {
        title: 'Time',
      },
    },
    mode: "external",
    actions: {
      add: false,
      edit: false,
      delete: false,
    },
    pager: {
      perPage: 25,
    },
    noDataMessage: ""
  };

  ipsecSettings = {
    columns: {
      wanInterface: {
        title: 'WAN Interface',
      },
      outbound: {
        title: 'Outbound Rate',
        filter: false,
        valuePrepareFunction: (value) => {
          return (value / 125000) + " Mbps";
        }
      },
      inbound: {
        title: 'Inbound Rate',
        filter: false,
        valuePrepareFunction: (value) => {
          return (value / 125000) + " Mbps";
        }
      },
      timestamp: {
        title: 'Time',
      },
    },
    mode: "external",
    actions: {
      add: false,
      edit: false,
      delete: false,
    },
    pager: {
      perPage: 25,
    },
    noDataMessage: ""
  };*/

  baseOptions = {
    color: this.colorPalette,
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        var result = params[0].axisValueLabel + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value + "%</br>";
        });
        return result;
      },
      axisPointer: {
        type: 'shadow',
      }
    },
    legend: {
      type: 'scroll',
      data: ['Inbound', 'Outbound'],
    },
    grid: {
      left: '3%',
      right: '3%',
      top: '25',
      bottom: '50',
      containLabel: true,
    },
    xAxis: {
      name: "Devices",
      nameLocation: "center",
      axisLabel: false,
      axisTick: false,
      data: this.bwDevices,
    },
    yAxis: {
      //name: "Percentage",
      //nameLocation: "center",
      //nameRotate: 90,
      //nameGap: 30,
      min: 0,
      //max: 100,
      axisLabel: {
        formatter: '{value}%'
      }
    },
    series: [
      {
        name: 'Inbound',
        type: 'bar',
        data: this.inboundData,
        animationDelay: function (idx) {
          return idx * 10;
        },
      }, {
        name: 'Outbound',
        type: 'bar',
        data: this.outboundData,
        animationDelay: function (idx) {
          return idx * 10;
        },
      }
    ]
  };

  options = this.baseOptions;

  constructor(private liveMonitorService: LiveMonitoringService,private dashboardService: CustomDashboardService, private router: Router, private analyticsService: AnalyticsService, private themeService: NbThemeService,private local:LocalS,private modalService: NgbModal) {
    //this.deviceSource = new LocalDataSource();
  }

  ngOnInit() {
    if (this.isLogin()) {
     this.addcustom()
      this.updateDeviceStatus();
      this.timeFormat = LocalS.getCurrentTime();
      this.getInterfaceStatus();
      this.getIPSecStatus();
      this.getMPSecStatus();
      this.getAlertSummary();
      this.getBWUtil();
      this.getDashboardSettings();

      this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
        if (value != null) {
          this.reloadCurrentPage()
        }
      })

      this.refresh = interval(45000).subscribe(x => {
        this.updateDeviceStatus();
      });
      this.sub1 = interval(45000).subscribe(x => {
        this.getInterfaceStatus();
      });
      this.sub2 = interval(45000).subscribe(x => {
        this.getMPSecStatus();
      });
      this.sub3 = interval(60000).subscribe(x => {
        this.getAlertSummary();
      });
      this.sub4 = interval(60000).subscribe(x => {
        this.getBWUtil();
      });
      this.sub5 = interval(45000).subscribe(x => {
        this.getIPSecStatus();
      });

      this.themeSub = this.themeService.getJsTheme().subscribe(config => {
        const echartColors: any = config.variables.echarts;

        if (config.name == "dark") {
          this.loadingOpts.textColor = '#fff';
          this.loadingOpts.maskColor = 'rgba(0, 0, 0, 0.5)';
          this.isDark = true;
        } else {
          this.loadingOpts.textColor = '#000';
          this.loadingOpts.maskColor = 'rgba(255, 255, 255, 0.8)';
          this.isDark = false;
        }

        this.themeOption = {
          backgroundColor: echartColors.bg,
          legend: {
            textStyle: {
              color: echartColors.textColor,
            },
            pageTextStyle: {
              color: echartColors.textColor,
            },
          },
          xAxis: {
            axisLine: {
              lineStyle: {
                color: echartColors.axisLineColor,
              },
            },
            axisLabel: {
              textStyle: {
                color: echartColors.textColor,
              },
            },
          },
          yAxis: {
            axisLine: {
              lineStyle: {
                color: echartColors.axisLineColor,
              },
            },
            splitLine: {
              lineStyle: {
                color: echartColors.splitLineColor,
              },
            },
            axisLabel: {
              textStyle: {
                color: echartColors.textColor,
              },
            },
          },
        };

        if (typeof this.echartsInstance != 'undefined') {
          this.echartsInstance.setOption(this.themeOption);
        } else {
          setTimeout(() => { this.echartsInstance.setOption(this.themeOption); }, 1000);
        }
      });
    }
  }

  onChartInit(e: any) {
    this.echartsInstance = e;
  }

  isLogin(): boolean {
    let result = LocalS.getToken() != null ? true : false;
    return result;
  }
  getDashboardSettings() {
    this.loading = true;
      this.dashboardService.getDashboardConfig().subscribe((result:any) => {
        if(result.length){
        result.forEach(user => {
          let email={"pages":user.settings.pages,"custom_value":user.settings.custom_value,"status":user.status,"id":user.id}
          this.emails.push(email);
          if(email.pages == 'monitoring'){
            if(email.status == false){
              this.monitoring_customise = email.custom_value
            }else{
              this.monitoring_customise = ['Up Status', 'Down Status', 'Interface Status', 'FatPipes - Devices','IPSEC Tunnel Status', 'MPSEC Overlay Status', 'Top Bandwidth Usage from Last 5 Minutes','Top 10 Critical Alerts from Last 5 Minutes']
            }
          }
        });
      } else{
        this.monitoring_customise = ['Up Status', 'Down Status', 'Interface Status', 'FatPipes - Devices','IPSEC Tunnel Status', 'MPSEC Overlay Status', 'Top Bandwidth Usage from Last 5 Minutes','Top 10 Critical Alerts from Last 5 Minutes']
      }
      });
  }

customise_page(div_name){
  let flag = false;
  for(let i =0;i<= this.monitoring_customise.length;i++){
    if(this.monitoring_customise[i] == div_name){
      flag = true;
    }
  }
  return flag;
}

addcustom(){
  this.dashboardService.addCustom().subscribe(data=>{
    console.log(data)
  })
}
  reloadCurrentPage(){
    window.location.reload()
  }

  getInterfaceStatus() {
    this.interfaces = [];
    this.loading2 = true;
    this.liveMonitorService.getInterfaceStatus().subscribe((data: InterfaceStats[]) => {
      let tempData = {};
      data.forEach(result => {
        let interface_label_name=(Number(result.wan_interface) - 1) >20?"VWAN" + (Number(result.wan_interface) - 21):"WAN" + (Number(result.wan_interface) - 1);
        let wanInterface = interface_label_name;
        let interfaceStatus = result.status;

        try {
          tempData[result.device_name].push({ wan: wanInterface, status: interfaceStatus });
        } catch {
          tempData[result.device_name] = [];
          tempData[result.device_name].push({ wan: wanInterface, status: interfaceStatus });
        }
      });

      Object.keys(tempData).forEach(key => {
        this.interfaces.push({ name: key, interfaces: tempData[key] });
      });

      this.currentInterfaces = this.interfaces;
      this.loading2 = false;
    });
  }

  // getISPStatus() {
  //   this.interfaces = [];
  //   this.loading2 = true;
  //   this.liveMonitorService.getInterfaceStatus().subscribe((data: InterfaceStats[]) => {
  //     let tempData = {};
  //     data.forEach(result => {
  //       let wanInterface = "WAN" + (result.wan_interface - 1);
  //       let isISPUp = false;

  //       if (result.isp_up)
  //         isISPUp = true;

  //       //this.interfaces.push({ name: result.device_name, wan: wanInterface, isp: isISPUp });
  //       try {
  //         tempData[result.device_name].push({ wan: wanInterface, isp: isISPUp });
  //       } catch {
  //         tempData[result.device_name] = [];
  //         tempData[result.device_name].push({ wan: wanInterface, isp: isISPUp });
  //       }
  //     });

  //     Object.keys(tempData).forEach(key => {
  //       this.interfaces.push({ name: key, isps: tempData[key] });
  //     });

  //     this.currentInterfaces = this.interfaces;
  //     this.loading2 = false;
  //   });
  // }

  getIPSecStatus() {
    this.ipsecTunnels = [];
    this.loading6 = true;
    this.liveMonitorService.getIpSecStatus().subscribe((data: IPSecStats[]) => {
      let tempData = {};
      data.forEach(result => {
        let isUp = false;
        if (Number(result.status) >= 1)
          isUp = true;

        //this.ipsecTunnels.push({ name: result.device_name, tunnel_name: result.tunnel_name, status: isUp });
        try {
          tempData[result.device_name].push({ tunnel_name: result.tunnel_name, status: isUp });
        } catch {
          tempData[result.device_name] = [];
          tempData[result.device_name].push({ tunnel_name: result.tunnel_name, status: isUp });
        }
      });

      Object.keys(tempData).forEach(key => {
        this.ipsecTunnels.push({ name: key, tunnels: tempData[key] });
      });

      this.currentIPSecTunnels = this.ipsecTunnels;
      this.loading6 = false;
    });
  }

  getMPSecStatus() {
    this.tunnels = [];
    this.loading3 = true;
    this.liveMonitorService.getTunnelStatus().subscribe((data: MPSecStats[]) => {
      let tempData = {};
      data.forEach(result => {
        let isUp = false;
        if (result.is_up)
          isUp = true;

        //this.tunnels.push({ name: result.device_name, remote_ip: result.remote_ip, vpn_name: result.vpn_name, status: isUp });
        try {
          tempData[result.device_name].push({ vpn_name: result.vpn_name, remote_ip: result.remote_ip, status: isUp });
        } catch {
          tempData[result.device_name] = [];
          tempData[result.device_name].push({ vpn_name: result.vpn_name, remote_ip: result.remote_ip, status: isUp });
        }
      });

      Object.keys(tempData).forEach(key => {
        this.tunnels.push({ name: key, tunnels: tempData[key] });
      });

      this.currentTunnels = this.tunnels;
      this.loading3 = false;
    });
  }

  getAlertSummary() {
    this.criticalAlerts = [];
    this.loading4 = true;
    this.liveMonitorService.getTextAlerts("5 minutes", "10").subscribe((data: TextAlert[]) => {
      data.forEach(result => {
        console.log(data)
        let date = this.local.time_format(result.time,this.timeFormat)
        let tempData = "";
        if (result.data.wan_interface != null) {
          // getting from  eth1,2,3,4  and 21,22 like that.so reducing 20 for VWAN or 0  for WAN Interface here
          let interface_label_name=(Number(result.data.wan_interface)) >20?"VWAN" + (Number(result.data.wan_interface) - 20):"WAN" + (Number(result.data.wan_interface));
          tempData += " - " +interface_label_name;
          tempData += " - " + result.data.isp_name;
        } else if (result.data.isp_name != null) {
          tempData += " - " + result.data.isp_name;
        } else if (result.data.port != null) {
          let interface_label_name=(Number(result.data.port) - 1) >20?"VWAN" + (Number(result.data.port) - 21):"WAN" + (Number(result.data.port) - 1);
          tempData += " - " + interface_label_name;
        } else if (result.data.vpn_name != null) {
          tempData += " - " + result.data.vpn_name;
        } else if (result.data.tunnel_name != null) {
          tempData += " - " + result.data.tunnel_name;
        } else if (result.data.ip_address != null && result.data.username != null) {
          tempData += " - " + result.data.ip_address + " - " + result.data.username;
        }


        if (result.stats_name == 'isp_status') {
          if(result.data.threshold == 'down'){
          tempData += " Down "
          }else{
            tempData += " Up "
          }
          //tempData += result.data.threshold
        } else if (result.stats_name == 'line_failover_status') {
          if (Number(result.data.threshold) >= 100) {
            tempData += result.data.wan_interface + " reached 100% threshold";
          } else if (Number(result.data.threshold) >= 95) {
            tempData += result.data.wan_interface + " reached 95% threshold";
          } else if (Number(result.data.threshold) >= 90) {
            tempData += result.data.wan_interface + " reached 90% threshold";
          } else if (result.data.threshold == "down") {
            tempData += result.data.wan_interface + " line deactivated";
          } else if (result.data.threshold == "up") {
            tempData += result.data.wan_interface + " line activated";
          }
        } else if (result.stats_name == 'device_status') {
          tempData += " Down "
        } else if (result.stats_name == 'bgp_stats') {
          tempData += " - "+ result.data.name + " - "+ result.data.neighbor_ip + " - " + " Down "
        }else if (result.stats_name == 'ospf_stats') {
          tempData += " - "+ result.data.name + " - "+ result.data.neighbor_id + " - " + " Down "
        }else if (result.stats_name == 'device_route_overlay_status') {
          tempData += " Down "
        } else if (result.stats_name == 'interface_stats_latency' || result.stats_name == 'interface_stats_jitter' || result.stats_name == 'tunnel_stats_latency' || result.stats_name == 'tunnel_stats_jitter' ) {
          tempData += " Reached " + result.data.thresholdValue + "ms threshold"
        } else if (result.stats_name == 'ipsec_tunnel' || result.stats_name == 'tunnel') {
          tempData += " Down "
        } else if (result.stats_name == 'bw_upload' || result.stats_name == 'bw_download' || result.stats_name == 'tunnel_stats_pktloss_in' || result.stats_name == 'tunnel_stats_pktloss_out' || result.stats_name == 'interface_stats_pktloss') {
          tempData += " Reached " + result.data.thresholdValue + "% threshold"
        } else if (result.stats_name == 'cpu_used_percent' || result.stats_name == 'memory_used_percent') {
          tempData += " Reached " + result.data.thresholdValue + "% threshold"
        } else if (result.stats_name == 'login_attempts') {
          tempData += " Failed " + result.data.consecutive_periods + "attempts"
        } else if (result.stats_name == 'wan_data_rate_stats_inbound' || result.stats_name == 'wan_data_rate_stats_outbound') {
          tempData += " Reached " + result.data.thresholdValue + "Mbps threshold"
        } else if(result.stats_name == 'ids_stats'){
          tempData +=  result.data.src_ip +" - "+result.data.dst_ip +" - "+ result.data.severity +" - "+ result.data.classtype
        }else if(result.stats_name == 'threat_stats'){
          tempData += result.data.threat_dest_ip +" - "+ result.data.threat_severity +" - "+ result.data.threat_type + " - " + result.data.threat_name
        }else if(result.stats_name =='temp_stats'){
          tempData += result.data.label + ' - '+" Reached " + result.data.temp_value + "°C threshold"
        } else {
          tempData += result.data.wan_interface + " Down "
        }
        this.criticalAlerts.push({ name: result.device_name, time: date, stats_name: this.alertTriggers[result.stats_name], data: tempData });
      });
      this.currentCriticalAlerts = this.criticalAlerts;
      this.loading4 = false;
    });
  }
  getBWUtil() {
    this.bwDevices = [];
    this.inboundData = [];
    this.outboundData = [];
    if (this.echartsInstance) {
      this.echartsInstance.setOption(this.baseOptions, true);
      this.echartsInstance.setOption(this.themeOption);
    }
    this.loading5 = true;
    this.liveMonitorService.getBandwidthUtilStats("5 minutes").subscribe((data: BwUtilStats[]) => {
      data.forEach(result => {
        this.bwDevices.push(result.device_name);
        this.inboundData.push(Number(result.in_percent));
        this.outboundData.push(Number(result.out_percent));
      });
      this.mergeOption = { xAxis: { data: this.bwDevices.reverse() }, series: [{ data: this.inboundData.reverse() }, { data: this.outboundData.reverse() }] };
      this.loading5 = false;
    });
  }

  updateDeviceStatus() {
    this.loading = true;
    //this.currentAllDevices = [];
    this.devicesUp = [];
    this.devicesDown = [];
    this.disableDevices = [];
    //this.devicesAll = [];
    this.devUp = 0;
    this.devDown = 0;

    this.liveMonitorService.getDevicesDown().subscribe((data: DevicesStats[]) => {
      this.loading = true;
      data.forEach(result => {
        this.devicesDown.push({ device_name: result.device_name, id: result.device_id });

        //this.devicesAll.push({ device_name: result.device_name, id: result.device_id, status: '<span class="device-down">DOWN</span>' });
        //this.devDown += 1;
      });
      this.devDown = this.devicesDown.length;
      this.currentDevDown = this.devDown;
      //this.deviceSource.load(this.devicesAll);
      this.currentDownDevices = this.devicesDown;

      this.currentAllDevices = [...this.currentDownDevices, ...this.currentUpDevices];
      this.loading = false;
    });

    this.liveMonitorService.getDisableDevice().subscribe((data: DevicesStats[]) => {
      this.loading = true;
      data.forEach(result => {
        this.disableDevices.push({ device_name: result.device_name, id: result.device_id });
      });
      this.devDisable = this.disableDevices.length;
      this.currentDevDisable = this.devDown;
      this.currentDisableDevices = this.disableDevices;

      this.currentAllDevices = [...this.currentDownDevices, ...this.currentUpDevices, ...this.currentDisableDevices];
      this.loading = false;
    });

    this.liveMonitorService.getDevicesUp().subscribe((data: DevicesStats[]) => {
      this.loading = true;
      data.forEach(result => {
        if (result.ha == true) {
          if (result.standby_status == "UP") {
            this.devicesUp.push({ device_name: result.device_name, id: result.device_id, status: true });
          } else {
            this.devicesUp.push({ device_name: result.device_name, id: result.device_id, status: false });
          }
        } else {
          this.devicesUp.push({ device_name: result.device_name, id: result.device_id, status: true });
        }

        //this.devicesAll.push({ device_name: result.device_name, id: result.device_id, status: '<span class="device-up">UP</span>'});
        //this.devUp += 1;
      });
      this.devUp = this.devicesUp.length;
      this.currentDevUp = this.devUp;
      //this.deviceSource.load(this.devicesAll);
      this.currentUpDevices = this.devicesUp;

      this.currentAllDevices = [...this.currentDownDevices, ...this.currentUpDevices];
      this.loading = false;
    });
  }

  // getDeviceInfo(deviceID) {
  //   this.analyticsService.currentDevice.next(deviceID);
  //   this.router.navigate(["/pages/analytics"]);
  // }

  
  getDeviceInfo(deviceID,customerID) {
    //this.analyticsService.currentDevice.next(deviceID);
    //this.router.navigate(["/pages/analytics"]);
    const activeModal = this.modalService.open(NavpopComponent, { windowClass: 'sm'});
    activeModal.componentInstance.deviceID = deviceID;
    activeModal.componentInstance.customerID = customerID;

  }
  ngOnDestroy() {
    if (this.refresh != undefined)
      this.refresh.unsubscribe();
    if (this.sub1 != undefined)
      this.sub1.unsubscribe();
    if (this.sub2 != undefined)
      this.sub2.unsubscribe();
    if (this.sub3 != undefined)
      this.sub3.unsubscribe();
    if (this.sub4 != undefined)
      this.sub4.unsubscribe();
    if (this.sub5 != undefined)
      this.sub5.unsubscribe();
  }
}
