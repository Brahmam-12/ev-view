import { Component, OnInit, OnDestroy } from '@angular/core';
import { Observable, interval } from 'rxjs';
import { GlobalAlertsService } from './global-alerts.service';
// import { LocalDataSource } from 'ng2-smart-table';
import { NbThemeService } from '@nebular/theme';
import { AlertCount } from './alertCount';
import { AlertDetails } from './alertDetails';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../analytics/deviceTimePeriods';
import { DeviceInfo } from '../devices/deviceInfo';
import { AlertStates } from './alertStates';
import { AlertHistory } from './alertHistory';
import { AlertReport } from './alertReport';
import { timePeriods as dataTimePeriods,timePeriods1 as dataTimePeriods1,timePeriods2 as dataTimePeriods2,timePeriods3 as dataTimePeriods3 } from '../reports/timePeriods';
import { LocalS } from 'app/auth/utils/Locstorage';
import { AnalyticsService } from '../analytics/analytics.service';

@Component({
  selector: 'global-alerts',
  templateUrl: './global-alerts.component.html',
  styleUrls: ['./global-alerts.component.scss'],
  providers:[LocalS]
})
export class GlobalAlertsComponent implements OnInit, OnDestroy {
  colorPalette = ["#ff3d71", "#ffaa00", "#0095ff", "#71df9e"];
  colorPalette2 = ['#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#92f2bc', '#FFDB5C', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF'];
  colorPalette3 = ['#4992ff', '#7cffb2', '#fddd60', '#ff6e76', '#58d9f9', '#05c091', '#ff8a45', '#8d48e3', '#dd79ff'];

  alertTriggers = {
    'device_status': { name: "Device Status", group: "Device" },
    'device_route_overlay_status': { name: "Device Route Overlay Status", group: "Device Route Overlay" },
    'route_test_status': { name: "Route Test Status", group: "Interface" },
    'isp_status': { name: "ISP Status", group: "Interface" },
    'line_failover_status':{ name: "Line Failover Status" , group: "Interface"},
    'router_status': { name: "Router Status", group: "Interface" },
    'bw_download': { name: "Interface Bandwidth Download", group: "Interface" },
    'bw_upload': { name: "Interface Bandwidth Upload", group: "Interface" },
    'interface_stats_latency': { name: "Interface Latency", group: "Interface" },
    'interface_stats_jitter': { name: "Interface Jitter", group: "Interface" },
    'interface_stats_pktloss': { name: "Interface Packet Loss", group: "Interface" },
    'ipsec_tunnel': { name: "IPSec Tunnel Status", group: "IPSec Tunnel" },
    'bgp_stats': { name: "BGP Status", group: "BGP" },
    'tunnel': { name: "MPSec Overlay Status", group: "MPSec Overlay" },
    'tunnel_stats_latency': { name: "MPSec Overlay Latency", group: "MPSec Overlay" },
    'tunnel_stats_jitter': { name: "MPSec Overlay Jitter", group: "MPSec Overlay" },
    'tunnel_stats_pktloss_in': { name: "MPSec Overlay Packet Loss In", group: "MPSec Overlay" },
    'tunnel_stats_pktloss_out': { name: "MPSec Overlay Packet Loss Out", group: "MPSec Overlay" },
    'wan_data_rate_stats_inbound': { name: "WAN Data Rate Inbound", group: "WAN Data Rate" },
    'wan_data_rate_stats_outbound': { name: "WAN Data Rate Outbound", group: "WAN Data Rate" },
    'cpu_used_percent': { name: "CPU Utilization", group: "System" },
    'memory_used_percent': { name: "Memory Utilization", group: "System" },
    'login_attempts': { name: "Login Attempts", group: "Login" },
    'ospf_stats': { name: "Ospf Status", group: "Ospf" },
    'ids_stats': { name: "IDS Status", group: "IDS" },
     'threat_stats': { name: "Threat Status", group: "Threat" },
      'temp_stats': { name: "CPU Temperature Status", group: "Temperature" },
  };

  alertLevels = {
    "1": "Critical",
    "2": "Major",
    "3": "Warning",
    "4": "Info"
  };
  timeFormat:any
  timeIntervals = timePeriods;
  selectedItem = this.timeIntervals[0].value;
  selectedItem2 = this.timeIntervals[0].value;
  selectedItem3 = this.timeIntervals[0].value;
  timeIntervals2 = dataTimePeriods;
  selectedItem4 = this.timeIntervals2[0].value;
  isDark = false;

  devices: Observable<DeviceInfo[]>;
  selectedDevice = null;

  sub: any;
  themeSub: any;
  refresh: any;

  // source: LocalDataSource;

  criticalCount = "0";
  majorCount = "0";
  warningCount = "0";
  infoCount = "0";
  criticalCountLive = "0";
  majorCountLive = "0";
  warningCountLive = "0";
  infoCountLive = "0";
  loading = false;
  time:any;
  criticalAlertsData = [];
  majorAlertsData = [];
  warningAlertsData = [];
  infoAlertsData = [];
  alertsInstance: any;
  alertOption: any;
  themeOption: any;
  loading1 = false;
  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  alertNames = [];
  countData = [];
  countInstance: any;
  countOption: any;
  loading6 = false;

  alertStates = [];
  loading2 = false;
  selectedAlertRule: any;
  selectedAlertRuleState = "";

  reportData = [];
  reportInstance: any;
  reportOption: any;
  loading3 = false;

  status = true;
  line_status=false;
  percent = false;
  ms = false;
  mbps = false;
  deviceType = true;
  interfaceType = false;
  ipsecTunnelType = false;
  bgpTunnelType = false;
  ospfTunnelType = false;
  tunnelType = false;
  systemType = false;
  loginType = false;
  attempts = false;
  ipsecTunnels = "";
  bgpTunnels = "";
  mpsecTunnels = "";
  ospfTunnels = "";
  interfaces = "";
  alertDetails = {
    id: "", lastRun: "", state: "", enabled: "", enabled_notifications: "", device_id: "", option: "", operator: "",
    threshold: "", consecutive_periods: "", period: "", alert_level: "", device_name: "", stats_name: "", email: "",
    phone: "", interfaces: "", ipsec_tunnels: "", bgp_stats_tunnels:"", mpsec_tunnels: "", okState: "", temp_stats_name: "", temp_interfaces: "", temp_ipsec: "", temp_mpsec: "", temp_bgp: "",temp_ospf: "", ospf_stats_tunnels:""
  };
  loading4 = false;

  alertHistory = [];
  alarmOptions = [ { name: "All", value: "all" }, { name: "Alarms Only", value: "alarms" } ];
  selectedAlarmOption = "all";
  loading5 = false;

  settings = {
    columns: {
      name: {
        title: 'FatPipe Name',
      },
      level: {
        title: 'Alert Level',
        type: 'html',
        valuePrepareFunction: (value) => {
          if (value == 'CRITICAL')
            return '<span class="critical">' + value + '</span>';
          else if (value == 'MAJOR')
            return '<span class="major">' + value + '</span>';
          else
            return '<span class="warning">' + value + '</span>';
        }
      },
      description: {
        title: 'Description',
      },
      info: {
        title: 'Details',
      },
      time: {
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

  baseOptions = { // alerts line chart
    color: this.colorPalette,
    tooltip: {
      trigger: 'axis',
      confine: true,
      formatter: function (params) {
        var date = new Date(params[0].value[0]);
        var day = [(date.getMonth() + 1), date.getDate()];
        var time = [date.getHours(), (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(), (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()];
        var result = day.join('/') + ", " + time.join(':') + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value[1] + "</br>";
        });
        return result;
      },
      axisPointer: {
        type: 'line'
      }
    },
    legend: {
      data: ['Critical Alerts', 'Major Alerts', 'Warning Alerts', 'Info Alerts'],
      type: 'scroll'
    },
    grid: {
      left: '3%',
      right: '3%',
      top: '25',
      bottom: '50',
      containLabel: true,
    },
    toolbox: {
      left: "left",
      top: "bottom",
      itemSize: 12,
      feature: {
        saveAsImage: {
          name: "Timeline of All Alerts",
          title: "Save as Image",
          pixelRatio: 2,
          excludeComponents: ['toolbox', 'dataZoom'],
        },
      },
    },
    dataZoom: [{ type: 'inside' }, { }],
    xAxis: [{
      name: "Time",
      nameLocation: "center",
      nameGap: 20,
      type: 'time',
      axisLabel: {
        formatter: function (value, index) {
          var date = new Date(value);
          var day = [(date.getMonth() + 1), date.getDate()];
          if (index === 0) {
            day.unshift(date.getFullYear());
          }
          var time = [date.getHours(), (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(), (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()];
          return day.join('/') + ", " + time.join(':');
        }
      },
    }],
    yAxis: [{
      type: 'value',
      name: "Number of Alerts",
      nameLocation: "center",
      nameGap: 20,
      minInterval: 1,
    }],
    series: [
      {
        name: 'Critical Alerts',
        type: 'line',
        data: this.criticalAlertsData,
      },
      {
        name: 'Major Alerts',
        type: 'line',
        data: this.majorAlertsData,
      },
      {
        name: 'Warning Alerts',
        type: 'line',
        data: this.warningAlertsData,
      },
      {
        name: 'Info Alerts',
        type: 'line',
        data: this.infoAlertsData,
      },
    ],
  };

  baseOptions2 = { // reports chart
    color: this.colorPalette2,
    tooltip: {
      trigger: 'axis',
      confine: true,
      formatter: function (params) {
        var date = new Date(params[0].value[0]);
        var day = [(date.getMonth() + 1), date.getDate()];
        var time = [date.getHours(), (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(), (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()];
        var result = day.join('/') + ", " + time.join(':') + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value[1] + "</br>";
        });
        return result;
      },
      axisPointer: {
        type: 'line'
      }
    },
    legend: {
      type: 'scroll'
    },
    grid: {
      left: '3%',
      right: '3%',
      top: '25',
      bottom: '50',
      containLabel: true,
    },
    toolbox: {
      left: "left",
      top: "bottom",
      itemSize: 12,
      feature: {
        saveAsImage: {
          name: "Alert Rule State Summary",
          title: "Save as Image",
          pixelRatio: 2,
          excludeComponents: ['toolbox', 'dataZoom'],
        },
      },
    },
    dataZoom: [{ type: 'inside' }, { }],
    xAxis: [{
      name: "Time",
      nameLocation: "center",
      nameGap: 20,
      type: 'time',
      axisLabel: {
        formatter: function (value, index) {
          var date = new Date(value);
          var day = [(date.getMonth() + 1), date.getDate()];
          if (index === 0) {
            day.unshift(date.getFullYear());
          }
          var time = [date.getHours(), (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(), (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()];
          return day.join('/') + ", " + time.join(':');
        }
      },
    }],
    yAxis: [{
      type: 'value',
      nameLocation: "center",
      nameGap: 30,
    }],
    series: [{
      type: "line",
      data: this.reportData,
    }],
  };

  baseOptions3 = { // alerts count bar chart
    color: this.colorPalette2,
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        var result = params[0].axisValueLabel + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value + "</br>";
        });
        return result;
      },
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: false,
      type: 'scroll',
    },
    grid: {
      left: '3%',
      right: '3%',
      top: '25',
      bottom: '50',
      containLabel: true,
    },
    xAxis: {
      name: "Alert Type",
      nameLocation: "center",
      nameGap: 30,
      axisTick: false,
      axisLabel: false,
      data: this.alertNames,
    },
    yAxis: {
      minInterval: 1,
    },
    series: [{
      name: 'Count',
      type: 'bar',
      data: this.countData,
      animationDelay: function (idx) {
        return idx * 10;
      }
    }],
  };

  options = this.baseOptions;

  options2 = this.baseOptions2;

  options3 = this.baseOptions3;

  constructor(private globalAlertService: GlobalAlertsService, private themeService: NbThemeService,private local:LocalS,private analyticsService:AnalyticsService) {
    // this.source = new LocalDataSource();
  }

  ngOnInit() {
    this.getTimePeriod()
    this.devices = this.globalAlertService.getAllDevices();
    this.timeFormat = LocalS.getCurrentTime();

    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.reloadCurrentPage()
      }
    })
    this.sub = this.globalAlertService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.selectedDevice = value;
        this.getAlertCount();
        this.getAlertsChart(this.selectedItem);
        this.getAlertsStatsCount(this.selectedItem3);
        this.getAlertStates();
      }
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

      this.themeOption = { //bar and line chart
        backgroundColor: echartColors.bg,
        legend: {
          textStyle: {
            color: echartColors.textColor,
          },
          pageTextStyle: {
            color: echartColors.textColor,
          },
        },
        xAxis: [{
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
        }],
        yAxis: [{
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
        }],
      };

      if (typeof this.alertsInstance != 'undefined') {
        this.alertsInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.alertsInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.reportInstance != 'undefined') {
        this.reportInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.reportInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.countInstance != 'undefined') {
        this.countInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.countInstance.setOption(this.themeOption); }, 1000);
      }
    });

    this.refresh = interval(300000).subscribe(x => { //refreshes every 5 mins
      this.getAlertCount();
    });
  }

  getTimePeriod(){
    this.analyticsService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
      this.timeIntervals2 = dataTimePeriods1;
       this.selectedItem = this.timeIntervals[0].value;
       this.selectedItem2 =  this.timeIntervals[0].value;
       this.selectedItem3 =  this.timeIntervals[0].value;
       this.selectedItem4 =  this.timeIntervals2[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.timeIntervals2 = dataTimePeriods2;
        this.selectedItem = this.timeIntervals[0].value;
        this.selectedItem2 =  this.timeIntervals[0].value;
        this.selectedItem3 =  this.timeIntervals[0].value;
        this.selectedItem4 =  this.timeIntervals2[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.timeIntervals2 = dataTimePeriods2;
        this.selectedItem = this.timeIntervals[0].value;
        this.selectedItem2 =  this.timeIntervals[0].value;
        this.selectedItem3 =  this.timeIntervals[0].value;
        this.selectedItem4 =  this.timeIntervals2[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.timeIntervals2 = dataTimePeriods;
        this.selectedItem = this.timeIntervals[0].value;
        this.selectedItem2 =  this.timeIntervals[0].value;
        this.selectedItem3 =  this.timeIntervals[0].value;
        this.selectedItem4 =  this.timeIntervals2[0].value;
       }
      }
    })
   }

  onAlertsChartInit(e: any) {
    this.alertsInstance = e;
  }

  onCountChartInit(e: any) {
    this.countInstance = e;
  }

  reloadCurrentPage(){
    window.location.reload()
  }

  onReportChartInit(e: any) {
    this.reportInstance = e;
  }

  updateDisplayedData(data) {
    this.globalAlertService.currentDevice.next(data);
  }

  getAlertCount() {
    this.criticalCount = "0";
    this.majorCount = "0";
    this.warningCount = "0";
    this.infoCount = "0";
    this.loading = true;
    this.globalAlertService.getAlertCount().subscribe((data: AlertCount[]) => {
      data.forEach(result => {
        if (result.alert_level == 1) {
          this.criticalCount = result.count;
        } else if (result.alert_level == 2) {
          this.majorCount = result.count;
        } else if (result.alert_level == 3) {
          this.warningCount = result.count;
        } else if (result.alert_level == 4) {
          this.infoCount = result.count;
        }
      });
      this.criticalCountLive = this.criticalCount;
      this.majorCountLive = this.majorCount;
      this.warningCountLive = this.warningCount;
      this.infoCountLive = this.infoCount;
      this.loading = false;
    });
  }

  getAlertsChart(interval) {
    this.criticalAlertsData = [];
    this.majorAlertsData = [];
    this.warningAlertsData = [];
    this.infoAlertsData = [];
    if (this.alertsInstance) {
      this.alertsInstance.setOption(this.baseOptions, true);
      this.alertsInstance.setOption(this.themeOption);
    }
    this.loading1 = true;
    this.globalAlertService.getAlertLog(interval).subscribe((data: AlertCount[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          let date2 = this.local.time_format(result.time,this.timeFormat)
          if (result.alert_level == 1) {
            this.criticalAlertsData.push([date2, result.count]);
          } else if (result.alert_level == 2) {
            this.majorAlertsData.push([date2, result.count]);
          } else if (result.alert_level == 3) {
            this.warningAlertsData.push([date2, result.count]);
          } else if (result.alert_level == 4) {
            this.infoAlertsData.push([date2, result.count]);
          }
        });
        this.alertOption = { dataZoom: { start: 0, end: 100 }, series: [{ data: this.criticalAlertsData }, { data: this.majorAlertsData, }, { data: this.warningAlertsData, }, { data: this.infoAlertsData, }] };
      } else {
        let date3 = new Date().getTime();
        this.alertOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
      }
      this.loading1 = false;
    });
  }

  getAlertsStatsCount(interval) {
    this.alertNames = [];
    this.countData = [];
    if (this.countInstance) {
      this.countInstance.setOption(this.baseOptions3, true);
      this.countInstance.setOption(this.themeOption);
    }
    this.loading6 = true;
    this.globalAlertService.getAlertStatsCount(interval).subscribe((data: AlertCount[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          let alertlevel = this.alertLevels[String(result.alert_level)];
          this.alertNames.push(this.alertTriggers[result.stats_name].name + " - " + alertlevel);
          this.countData.push(result.count);
        });
        this.countOption = { xAxis: { data: this.alertNames }, series: [{ data: this.countData }] };
      } else {
        this.alertNames.push("No Data");
        this.countData.push({ name: "No Data", value: 0 });
        this.countOption = { xAxis: { data: this.alertNames }, series: [{ data: this.countData }] };
      }
      this.loading6 = false;
    });
  }

  getAlertStates() {
    this.alertStates = [];
    this.selectedAlertRule = null;
    this.loading2 = true;
    this.globalAlertService.getAlertStates().subscribe((data: AlertStates[]) => {
      //console.log(data);
      if (data.length > 0) {
        data.forEach(result => {
          let okState = false;
          if (result.state == "OK") {
            okState = true;
          }
          this.alertStates.push({ id: result.alert_id, stats_name: this.alertTriggers[result.stats_name].name, okState: okState });
        });
      } else {
        this.alertStates.push({ id: "null", stats_name: "NO_ALERT_RULES", okState: true });
      }
      this.selectedAlertRule = this.alertStates[0].id;
      this.selectedAlertRuleState = this.alertStates[0].okState;
      this.getAlertRuleDetails(this.selectedAlertRule, this.selectedAlertRuleState);
      this.getAlertHistory(this.selectedItem2, this.selectedAlertRule, this.selectedAlarmOption);
      this.loading2 = false;
    });
  }

 getReportChart(alertRule, interval) {
    if(alertRule != 'null'){
      let body = {};
      body["stats_name"] = alertRule.temp_stats_name;
      body["option"] = alertRule.option;
      body["consecutive_periods"] = alertRule.consecutive_periods;
      body["period"] = alertRule.period;
      body["interval"] = interval;
      if (this.alertTriggers[alertRule.temp_stats_name].group == "Interface" || this.alertTriggers[alertRule.temp_stats_name].group == "WAN Data Rate") {
        body["interfaces"] = alertRule.temp_interfaces;
      } else if (this.alertTriggers[alertRule.temp_stats_name].group == "IPSec Tunnel") {
        body["ipsec_tunnels"] = alertRule.temp_ipsec;
      } else if (this.alertTriggers[alertRule.temp_stats_name].group == "BGP") {
        body["bgp_stats_tunnels"] = alertRule.temp_bgp;
      } else if (this.alertTriggers[alertRule.temp_stats_name].group == "MPSec Overlay") {
        body["mpsec_tunnels"] = alertRule.temp_mpsec;
      } else if (this.alertTriggers[alertRule.temp_stats_name].group == "Ospf") {
      body["ospf_stats_tunnels"] = alertRule.temp_ospf;
    }

      this.reportData = [];
      if (this.reportInstance) {
        this.reportInstance.setOption(this.baseOptions2, true);
        this.reportInstance.setOption(this.themeOption);
      }
      this.loading3 = true;
      this.globalAlertService.getAlertReport(body).subscribe((data: AlertReport[]) => {
        if (data.length > 0) {
          if (alertRule.temp_stats_name == "device_status") {
            // no historical down data points, do nothing for now
          } else if (alertRule.temp_stats_name == "device_route_overlay_status") {
            // having three stats, can't display them all, do nothing for now
          }
          else if (alertRule.temp_stats_name == "line_failover_status") {
            // having two stats, can't display them all, do nothing for now
          } else if (alertRule.temp_stats_name == "wan_data_rate_stats_inbound") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 = new Date(result.time_period).getTime();
              try {
                tempData[result.port].push([date2, (Number(result.in_rate) / 125000).toFixed(3)]);
              } catch {
                tempData[result.port] = [];
                tempData[result.port].push([date2, (Number(result.in_rate) / 125000).toFixed(3)]);
              }
            });

            Object.keys(tempData).forEach(key => {
              let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
              legend.push(interface_label_name);
              this.reportData.push({ name: interface_label_name, type: 'line', data: tempData[key], markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.threshold) }] } });
            });
            this.reportOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, yAxis: { name: "Mbps" }, series: this.reportData };

          } else if (alertRule.temp_stats_name == "wan_data_rate_stats_outbound") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 = new Date(result.time_period).getTime();

              try {
                tempData[result.port].push([date2, (Number(result.out_rate) / 125000).toFixed(3)]);
              } catch {
                tempData[result.port] = [];
                tempData[result.port].push([date2, (Number(result.out_rate) / 125000).toFixed(3)]);
              }
            });

            Object.keys(tempData).forEach(key => {
              let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
              legend.push(interface_label_name);
              this.reportData.push({ name: interface_label_name, type: 'line', data: tempData[key], markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.threshold) }] } });
            });
            this.reportOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, yAxis: { name: "Mbps" }, series: this.reportData };

          } else if (alertRule.temp_stats_name == "ipsec_tunnel") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 = this.local.time_format(result.time,this.timeFormat)
              let tunnelStatus = Number(result.status);
              if (tunnelStatus > 1)
                tunnelStatus = 1;

              try {
                tempData[result.tunnel_name].push([date2, tunnelStatus]);
              } catch {
                tempData[result.tunnel_name] = [];
                tempData[result.tunnel_name].push([date2, tunnelStatus]);
              }
            });

            Object.keys(tempData).forEach(key => {
              legend.push(key);
              this.reportData.push({ name: key, type: 'line', data: tempData[key], showSymbol: false, sampling: 'min' });
            });
            this.reportOption = {
              legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.reportData, yAxis: { name: "Status", minInterval: 1, min: -0.5, max: 1.5,
                axisLabel: {
                  formatter: function (val) {
                    if (val == 1) {
                      return "UP";
                    } else if (val == 0) {
                      return "DOWN";
                    } else {
                      return "";
                    }
                  }
                }
              },
              tooltip: {
                formatter: function (params) {
                  var date = new Date(params[0].value[0]);
                  var day = [(date.getMonth() + 1), date.getDate()];
                  var time = [date.getHours(), (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(), (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()];
                  var result = day.join('/') + ", " + time.join(':') + '</br>';
                  params.forEach(function (item) {
                    let status = "DOWN";
                    if (item.value[1] == 1)
                      status = "UP";
                    result += item.marker + item.seriesName + ": " + status + "</br>";
                  });
                  return result;
                },
              }
            };

          } 
          else if (alertRule.temp_stats_name == "bgp_stats") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 = this.local.time_format(result.time,this.timeFormat)
              let bgpStatus = (result.state.toLowerCase());
              let bgpValue = 0
              if (bgpStatus == 'up'){
                bgpValue = 1
              }     

              try {
                tempData[result.name].push([date2, bgpValue]);
              } catch {
                tempData[result.name] = [];
                tempData[result.name].push([date2, bgpValue]);
              }
            });

            Object.keys(tempData).forEach(key => {
              legend.push(key);
              this.reportData.push({ name: key, type: 'line', data: tempData[key], showSymbol: false, sampling: 'min' });
            });
            this.reportOption = {
              legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.reportData, yAxis: { name: "Status", minInterval: 1, min: -0.5, max: 1.5,
                axisLabel: {
                  formatter: function (val) {
                    if (val == 1) {
                      return "UP";
                    } else if (val == 0) {
                      return "DOWN";
                    } else {
                      return "";
                    }
                  }
                }
              },
              tooltip: {
                formatter: function (params) {
                  var date = new Date(params[0].value[0]);
                  var day = [(date.getMonth() + 1), date.getDate()];
                  var time = [date.getHours(), (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(), (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()];
                  var result = day.join('/') + ", " + time.join(':') + '</br>';
                  params.forEach(function (item) {
                    let status = "DOWN";
                    if (item.value[1] == 1)
                      status = "UP";
                    result += item.marker + item.seriesName + ": " + status + "</br>";
                  });
                  return result;
                },
              }
            };

          }
           else if (alertRule.temp_stats_name == "ospf_stats") {
            let tempData = {};
            let legend = [];
            //console.log(data,'data')
            data.forEach(result => {
              let date2 = this.local.time_format(result.time,this.timeFormat)
              let ospfStatus = (result.state.toLowerCase());
              let ospfValue = 0
              if (ospfStatus == 'up'){
                ospfValue = 1
              }

              try {
                tempData[result.name].push([date2, ospfValue]);
              } catch {
                tempData[result.name] = [];
                tempData[result.name].push([date2, ospfValue]);
              }
            });

            Object.keys(tempData).forEach(key => {
              legend.push(key);
              this.reportData.push({ name: key, type: 'line', data: tempData[key], showSymbol: false, sampling: 'min' });
            });
            this.reportOption = {
              legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.reportData, yAxis: { name: "Status", minInterval: 1, min: -0.5, max: 1.5,
                axisLabel: {
                  formatter: function (val) {
                    if (val == 1) {
                      return "UP";
                    } else if (val == 0) {
                      return "DOWN";
                    } else {
                      return "";
                    }
                  }
                }
              },
              tooltip: {
                formatter: function (params) {
                  var date = new Date(params[0].value[0]);
                  var day = [(date.getMonth() + 1), date.getDate()];
                  var time = [date.getHours(), (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(), (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()];
                  var result = day.join('/') + ", " + time.join(':') + '</br>';
                  params.forEach(function (item) {
                    let status = "DOWN";
                    if (item.value[1] == 1)
                      status = "UP";
                    result += item.marker + item.seriesName + ": " + status + "</br>";
                  });
                  return result;
                },
              }
            };

          }
          else if (alertRule.temp_stats_name == "cpu_used_percent") {
            data.forEach(result => {
              let date2 =this.local.time_format(result.time_period,this.timeFormat)
              this.reportData.push([date2, result.cpu_util]);
            });
            this.reportOption = { legend: { data: ["CPU Utilization"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "CPU Utilization", data: this.reportData, markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.threshold) }] } }], yAxis: { axisLabel: { formatter: '{value}%' }, min: 0, max: 100 } };

          } else if (alertRule.temp_stats_name == "memory_used_percent") {
            data.forEach(result => {
              let date2 = this.local.time_format(result.time_period,this.timeFormat)
              this.reportData.push([date2, Math.abs(Number(result.mem_util))]);
            });
            this.reportOption = { legend: { data: ["Memory Utilization"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "Memory Utilization", data: this.reportData, markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.threshold) }] } }], yAxis: { axisLabel: { formatter: '{value}%' }, min: 0, max: 100 } };

          } else if (alertRule.temp_stats_name == "isp_status") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 = this.local.time_format(result.time,this.timeFormat)
              let interface_label_name=(Number(result.wan_interface) - 1) >20?"VWAN" + (Number(result.wan_interface) - 21):"WAN" + (Number(result.wan_interface) - 1);
              let wan_int = interface_label_name.toString() + " - " + result.isp_name;
              try {
                tempData[wan_int].push([date2, result.isp_up]);
              } catch {
                tempData[wan_int] = [];
                tempData[wan_int].push([date2, result.isp_up]);
              }
            });

            Object.keys(tempData).forEach(key => {
              legend.push(key);
              this.reportData.push({ name: key, type: 'line', data: tempData[key], showSymbol: false, sampling: 'min' });
            });
            this.reportOption = {
              legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.reportData, yAxis: {
                minInterval: 0.5,
                axisLabel: {
                  formatter: function (val) {
                    if (val == 1) {
                      return "UP";
                    } else if (val == 0) {
                      return "DOWN";
                    } else if (val == 0.5) {
                      return "UNKNOWN";
                    } else {
                      return "";
                    }
                  }
                },
                min: -0.3,
                max: 1.3,
              },
              tooltip: {
                formatter: function (params) {
                  var date = new Date(params[0].value[0]);
                  var day = [(date.getMonth() + 1), date.getDate()];
                  var time = [date.getHours(), (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(), (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()];
                  var result = day.join('/') + ", " + time.join(':') + '</br>';
                  params.forEach(function (item) {
                    let status = "DOWN";
                    if (item.value[1] == 1) {
                      status = "UP";
                    } else if (item.value[1] == 0.5) {
                      status = "UNKNOWN";
                    }
                    result += item.marker + item.seriesName + ": " + status + "</br>";
                  });
                  return result;
                },
              }
            };
          } else if (alertRule.temp_stats_name == "router_status") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 = this.local.time_format(result.time,this.timeFormat)
              let interface_label_name=(Number(result.wan_interface) - 1) >20?"VWAN" + (Number(result.wan_interface) - 21):"WAN" + (Number(result.wan_interface) - 1);
              let wan_int = interface_label_name.toString() + " - " + result.isp_name;
              //let wan_int = "WAN" + (result.wan_interface - 1).toString() + " - " + result.isp_name;
              try {
                tempData[wan_int].push([date2, result.router_up]);
              } catch {
                tempData[wan_int] = [];
                tempData[wan_int].push([date2, result.router_up]);
              }
            });

            Object.keys(tempData).forEach(key => {
              legend.push(key);
              this.reportData.push({ name: key, type: 'line', data: tempData[key], showSymbol: false, sampling: 'min' });
            });
            this.reportOption = {
              legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.reportData, yAxis: {
                minInterval: 0.5,
                axisLabel: {
                  formatter: function (val) {
                    if (val == 1) {
                      return "UP";
                    } else if (val == 0) {
                      return "DOWN";
                    } else {
                      return "";
                    }
                  }
                },
                min: -0.3,
                max: 1.3,
              },
              tooltip: {
                formatter: function (params) {
                  var date = new Date(params[0].value[0]);
                  var day = [(date.getMonth() + 1), date.getDate()];
                  var time = [date.getHours(), (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(), (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()];
                  var result = day.join('/') + ", " + time.join(':') + '</br>';
                  params.forEach(function (item) {
                    let status = "DOWN";
                    if (item.value[1] == 1) {
                      status = "UP";
                    }
                    result += item.marker + item.seriesName + ": " + status + "</br>";
                  });
                  return result;
                },
              }
            };
          } else if (alertRule.temp_stats_name == "bw_download") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 =this.local.time_format(result.time_period,this.timeFormat)

              try {
                tempData[result.wan_interface].push([date2, result.percent]);
              } catch {
                tempData[result.wan_interface] = [];
                tempData[result.wan_interface].push([date2, result.percent]);
              }
            });

            Object.keys(tempData).forEach(key => {
              let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
              legend.push(interface_label_name);
              this.reportData.push({ name: interface_label_name, type: 'line', data: tempData[key], markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.threshold) }] } });
            });
            this.reportOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.reportData, yAxis: { axisLabel: { formatter: '{value}%' }, min: 0 } };

          }else if (alertRule.temp_stats_name == "login_attempts") {
            data.forEach(result => {
              let date2 = this.local.time_format(result.time_period,this.timeFormat)
              this.reportData.push([date2, result.count]);
            });
            this.reportOption = { legend: { data: ["Login Attempts"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "Login Attempts", data: this.reportData, markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.count) }] } }], yAxis: { axisLabel: { formatter: '{value}' }, min: 0, max: 10 } };

          }  else if (alertRule.temp_stats_name == "bw_upload") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 = this.local.time_format(result.time_period,this.timeFormat)
              try {
                tempData[result.wan_interface].push([date2, result.percent]);
              } catch {
                tempData[result.wan_interface] = [];
                tempData[result.wan_interface].push([date2, result.percent]);
              }
            });

            Object.keys(tempData).forEach(key => {
              let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
              legend.push(interface_label_name);
              this.reportData.push({ name: interface_label_name, type: 'line', data: tempData[key], markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.threshold) }] } });
            });
            this.reportOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.reportData, yAxis: { axisLabel: { formatter: '{value}%' }, min: 0 } };

          } else if (alertRule.temp_stats_name == "interface_stats_latency") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 =this.local.time_format(result.time_period,this.timeFormat)
              try {
                tempData[result.wan_interface].push([date2, result.latency]);
              } catch {
                tempData[result.wan_interface] = [];
                tempData[result.wan_interface].push([date2, result.latency]);
              }
            });

            Object.keys(tempData).forEach(key => {
              let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
              legend.push(interface_label_name);
              this.reportData.push({ name: interface_label_name, type: 'line', data: tempData[key], markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.threshold) }] } });
            });
            this.reportOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, yAxis: { name: "ms" }, series: this.reportData };

          } else if (alertRule.temp_stats_name == "interface_stats_jitter") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 = this.local.time_format(result.time_period,this.timeFormat)
              try {
                tempData[result.wan_interface].push([date2, result.jitter]);
              } catch {
                tempData[result.wan_interface] = [];
                tempData[result.wan_interface].push([date2, result.jitter]);
              }
            });

            Object.keys(tempData).forEach(key => {
              let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
              legend.push(interface_label_name);
              this.reportData.push({ name: interface_label_name, type: 'line', data: tempData[key], markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.threshold) }] } });
            });
            this.reportOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, yAxis: { name: "ms" }, series: this.reportData };
          } else if (alertRule.temp_stats_name == "interface_stats_pktloss") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 = this.local.time_format(result.time_period,this.timeFormat)
              try {
                tempData[result.wan_interface].push([date2, result.packetloss]);
              } catch {
                tempData[result.wan_interface] = [];
                tempData[result.wan_interface].push([date2, result.packetloss]);
              }
            });

            Object.keys(tempData).forEach(key => {
              let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
              legend.push(interface_label_name);
              this.reportData.push({ name: interface_label_name, type: 'line', data: tempData[key], markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.threshold) }] } });
            });
            this.reportOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, yAxis: { axisLabel: { formatter: '{value}%' }, min: 0, max: 100 }, series: this.reportData };

          } else if (alertRule.temp_stats_name == "tunnel") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 = this.local.time_format(result.time,this.timeFormat)

              try {
                tempData[result.vpn_name].push([date2, result.is_up]);
              } catch {
                tempData[result.vpn_name] = [];
                tempData[result.vpn_name].push([date2, result.is_up]);
              }
            });
            Object.keys(tempData).forEach(key => {
              legend.push(key);
              this.reportData.push({ name: key, type: 'line', data: tempData[key], showSymbol: false, sampling: 'min' });
            });
            this.reportOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.reportData,
              yAxis: {
                name: "Status",
                minInterval: 1,
                axisLabel: {
                  formatter: function (val) {
                    if (val == 1) {
                      return "UP";
                    } else if (val == 0) {
                      return "DOWN";
                    } else {
                      return "";
                    }
                  }
                },
                min: -0.5,
                max: 1.5,
              },
              tooltip: {
                formatter: function (params) {
                  var date = new Date(params[0].value[0]);
                  var day = [(date.getMonth() + 1), date.getDate()];
                  var time = [date.getHours(), (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(), (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()];
                  var result = day.join('/') + ", " + time.join(':') + '</br>';
                  params.forEach(function (item) {
                    let status = "DOWN";
                    if (item.value[1] == 1)
                      status = "UP";
                    result += item.marker + item.seriesName + ": " + status + "</br>";
                  });
                  return result;
                },
              }
            };

          } else if (alertRule.temp_stats_name == "tunnel_stats_latency") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 = this.local.time_format(result.time_period,this.timeFormat)
              try {
                tempData[result.vpn_name].push([date2, (Number(result.latency) / 1000).toFixed(0)]);
              } catch {
                tempData[result.vpn_name] = [];
                tempData[result.vpn_name].push([date2, (Number(result.latency) / 1000).toFixed(0)]);
              }
            });
            Object.keys(tempData).forEach(key => {
              legend.push(key);
              this.reportData.push({ name: key, type: 'line', data: tempData[key], sampling: 'max', markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.threshold) }] } });
            });
            this.reportOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, yAxis: { name: "ms" }, series: this.reportData };

          } else if (alertRule.temp_stats_name == "tunnel_stats_jitter") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 =this.local.time_format(result.time_period,this.timeFormat)
              try {
                tempData[result.vpn_name].push([date2, result.jitter]);
              } catch {
                tempData[result.vpn_name] = [];
                tempData[result.vpn_name].push([date2, result.jitter]);
              }
            });
            Object.keys(tempData).forEach(key => {
              legend.push(key);
              this.reportData.push({ name: key, type: 'line', data: tempData[key], sampling: 'max', markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.threshold) }] } });
            });
            this.reportOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, yAxis: { name: "ms" }, series: this.reportData };
          } else if (alertRule.temp_stats_name == "tunnel_stats_pktloss_in") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 = this.local.time_format(result.time_period,this.timeFormat)
              try {
                tempData[result.vpn_name].push([date2, result.pkt_loss_in]);
              } catch {
                tempData[result.vpn_name] = [];
                tempData[result.vpn_name].push([date2, result.pkt_loss_in]);
              }
            });
            Object.keys(tempData).forEach(key => {
              legend.push(key);
              this.reportData.push({ name: key, type: 'line', data: tempData[key], sampling: 'max', markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.threshold) }] } });
            });
            this.reportOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, yAxis: { axisLabel: { formatter: '{value}%' }, min: 0, max: 100 }, series: this.reportData };
          } else if (alertRule.temp_stats_name == "tunnel_stats_pktloss_out") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 =this.local.time_format(result.time_period,this.timeFormat)
              try {
                tempData[result.vpn_name].push([date2, result.pkt_loss_out]);
              } catch {
                tempData[result.vpn_name] = [];
                tempData[result.vpn_name].push([date2, result.pkt_loss_out]);
              }
            });
            Object.keys(tempData).forEach(key => {
              legend.push(key);
              this.reportData.push({ name: key, type: 'line', data: tempData[key], sampling: 'max', markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.threshold) }] } });
            });
            this.reportOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, yAxis: { axisLabel: { formatter: '{value}%' }, min: 0, max: 100 }, series: this.reportData };
          } else if (alertRule.temp_stats_name == "temp_stats") {
            let tempData = {};
            let legend = [];
            data.forEach(result => {
              let date2 = this.local.time_format(result.time_period,this.timeFormat)
              try {
                tempData[result.label].push([date2, result.current]);
              } catch {
                tempData[result.label] = [];
                tempData[result.label].push([date2, result.current]);
              }
            });
            Object.keys(tempData).forEach(key => {
              legend.push(key);
              this.reportData.push({ name: key, type: 'line', data: tempData[key], sampling: 'max', markLine: { lineStyle: { color: ["#ff3d71"], type: "solid", width: 2 }, data: [{ yAxis: Number(alertRule.temp_value) }] } });
            });
            this.reportOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, yAxis: { axisLabel: { formatter: '{value}%' }, min: 0, max: 100 }, series: this.reportData };
          } 
        } else {

        }
        this.loading3 = false;
      });
    }else{
      if (this.reportInstance) {
        this.reportInstance.setOption(this.baseOptions2, true);
        this.reportInstance.setOption(this.themeOption);
      }
      this.reportOption = {
        legend: { show: false }, // Hide legend
        xAxis: {
          type: 'category',
          show: false, // Hide x-axis
          data: [], // Empty x-axis data
        },
        yAxis: {
          type: 'value',
          show: false, // Hide y-axis
          data: [],
          axisLabel: { show: false }, // Hide y-axis labels
        },
        series: [], // Empty series
        tooltip: { show: false }, // Hide tooltip
      };
      this.loading3 = false;
    }
  }



  getAlertRuleDetails(ruleID, ruleState) {
    this.status = false;
    this.line_status = false;
    this.percent = false;
    this.ms = false;
    this.mbps = false;
    this.ipsecTunnelType = false;
    this.bgpTunnelType = false;
    this.tunnelType = false;
    this.interfaceType = false;
    this.deviceType = false;
    this.systemType = false;
    this.attempts = false;
    this.ipsecTunnels = "";
    this.bgpTunnels = "";
    this.mpsecTunnels = "";
    this.loginType = false;
    this.interfaces = "";
    this.ospfTunnelType = false;
    this.ospfTunnels = "";
    this.alertDetails = {
      id: "", lastRun: "", state: "", enabled: "", enabled_notifications: "", device_id: "", option: "", operator: "",
      threshold: "", consecutive_periods: "", period: "", alert_level: "", device_name: "", stats_name: "", email: "", phone: "",
      interfaces: "", ipsec_tunnels: "", bgp_stats_tunnels:"", mpsec_tunnels: "", okState: "", temp_stats_name: "", temp_interfaces: "", temp_ipsec: "", temp_mpsec: "", temp_bgp: "", ospf_stats_tunnels:"",temp_ospf: "",
    };
    this.loading4 = true;
    this.globalAlertService.getAlertDetails(ruleID).subscribe((data: AlertDetails) => {
      //console.log(data);
      if (data._id != undefined) {
        let tempEnabled = "Disabled";
        if (data.data.alert_enabled) {
          tempEnabled = "Enabled";
        }

        let tempNoteEnabled = "Disabled";
        if (data.data.notification_enabled) {
          tempNoteEnabled = "Enabled";
        }

        let tempAlertLevel = this.alertLevels[data.data.alert_level];

        let tempEmail = "N/A";
        if (data.data.email != "") {
          tempEmail = data.data.email;
        }

        let tempPhone = "N/A";
        if (data.data.phone != "") {
          tempPhone = data.data.phone;
        }

        let date = this.local.time_format(data.lastFinishedAt,this.timeFormat)

        let trigger = data.data.stats_name;
        let triggerName = this.alertTriggers[trigger].name;
        if (trigger == 'device_status' || trigger=="ospf_stats" || trigger == 'isp_status' || trigger == 'router_status' || trigger == 'ipsec_tunnel' || trigger == 'tunnel' || trigger == 'device_route_overlay_status'||
         trigger=="bgp_stats" || trigger == "temp_stats" || trigger =='threat_stats' || trigger == 'ids_stats') {
          this.status = true;
        }
        else if( trigger=='line_failover_status' ) {
          this.line_status = true;
        } else if( trigger=='login_attempts' ) {
          this.attempts = true;
        }
        else if (trigger == 'bw_download' || trigger == 'bw_upload' || trigger == 'interface_stats_pktloss' || trigger == 'tunnel_stats_pktloss_in' || trigger == 'tunnel_stats_pktloss_out' || trigger == 'cpu_used_percent' || trigger == 'memory_used_percent') {
          this.percent = true;
        } else if (trigger == 'interface_stats_latency' || trigger == 'interface_stats_jitter' || trigger == 'tunnel_stats_latency' || trigger == 'tunnel_stats_jitter') {
          this.ms = true;
        } else if (trigger == 'wan_data_rate_stats_inbound' || trigger == 'wan_data_rate_stats_outbound') {
          this.mbps = true;
        }

        let group = this.alertTriggers[trigger].group;
        if (group == 'IPSec Tunnel') {
          this.ipsecTunnelType = true;
          this.ipsecTunnels = data.data.ipsec_tunnels;
        }

        if (group == 'BGP') {
          this.bgpTunnelType = true;
          this.bgpTunnels = data.data.bgp_stats_tunnels;
        }

        if (group == 'MPSec Overlay' || group == 'Device Route Overlay') {
          this.tunnelType = true;
          this.mpsecTunnels = data.data.mpsec_tunnels;
        }
      

        if (group == 'Ospf') {
          this.ospfTunnelType = true;
          this.ospfTunnels = data.data.ospf_stats_tunnels;
        }


        if (group == 'Interface' || group == 'WAN Data Rate' || group == 'Device Route Overlay') {
          this.interfaceType = true;
          let tempList = data.data.interfaces.split(',');
          for (var i = 0; i < tempList.length; i++) {
            let interface_label_name=(Number(tempList[i]) - 1) >20?"VWAN" + (Number(tempList[i]) - 21):"WAN" + (Number(tempList[i]) - 1);
            tempList[i] = interface_label_name;
          }
          this.interfaces = tempList.join(", ");
        }

        if (group == 'Device' || group == 'Device Route Overlay') {
          this.deviceType = true;
        }

        if (group == 'System') {
          this.systemType = true;
        }
        if (group == 'Login') {
          this.loginType = true;
        }

        this.alertDetails = {
          id: data._id, lastRun: date, state: ruleState, enabled: tempEnabled, enabled_notifications: tempNoteEnabled, device_id: data.data.device_id,
          option: data.data.option, operator: data.data.operator, threshold: String(data.data.threshold), consecutive_periods: String(data.data.consecutive_periods),
          period: data.data.period, alert_level: tempAlertLevel, 
          device_name: data.data.device_name, stats_name: triggerName, email: tempEmail, phone: tempPhone,
          interfaces: this.interfaces, ipsec_tunnels: this.ipsecTunnels,
           bgp_stats_tunnels: this.bgpTunnels, mpsec_tunnels: this.mpsecTunnels, 
           okState: ruleState, temp_stats_name: trigger,
          temp_interfaces: data.data.interfaces, temp_ipsec: data.data.ipsec_tunnels, temp_mpsec: data.data.mpsec_tunnels, temp_bgp: data.data.bgp_stats_tunnels,
   ospf_stats_tunnels: this.ospfTunnels, temp_ospf: data.data.ospf_stats_tunnels
        };
        this.getReportChart(this.alertDetails, this.selectedItem4);
      }else{
        this.loading4 = false;
        this.getReportChart('null', this.selectedItem4);
      }
      this.loading4 = false;
    });
  }

  getAlertHistory(interval, selectedRule, alarmsOption) {
    this.alertHistory = [];
    this.loading5 = true;
    this.globalAlertService.getAlertHistory(interval, selectedRule, alarmsOption).subscribe((data: AlertHistory[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          let date = this.local.time_format(result.time,this.timeFormat)
          let stateOK = false;
          if (result.data.state == "OK") {
            stateOK = true;
          }

          let tempData = "";
         if (result.data.wan_interface != null) {
             // getting from  eth1,2,3,4  and 21,22 like that.so reducing 20 for VWAN or 0  for WAN Interface here
            let interface_label_name=(Number(result.data.wan_interface)) >20?"VWAN" + (Number(result.data.wan_interface) - 20):"WAN" + (Number(result.data.wan_interface));
            tempData += " - " + interface_label_name;
            if (result.data.isp_name != null){
            tempData += " - " + result.data.isp_name;
            }
          } else if (result.data.port != null) {
            let interface_label_name=(Number(result.data.port) - 1) >20?"VWAN" + (Number(result.data.port) - 21):"WAN" + (Number(result.data.port) - 1);
            tempData += " - " +interface_label_name;
          } else if (result.data.vpn_name != null) {
            tempData += " - " + result.data.vpn_name;
          } else if (result.data.tunnel_name != null) {
            tempData += " - " + result.data.tunnel_name;
          } else if (result.data.alert_type != null) {
            tempData += " - " + this.alertTriggers[result.data.alert_type].name;
          }
          this.alertHistory.push({ time: date, state: stateOK, data: tempData });
        });
      } else {
        // let date = new Date().toLocaleString();
        // this.alertHistory.push({ time: date, state: true, data: "No Data" });
      }
      this.loading5 = false;
    });
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
    if (this.refresh != undefined)
      this.refresh.unsubscribe();
  }
}
