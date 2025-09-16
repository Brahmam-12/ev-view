import { Component, AfterViewInit, OnDestroy, OnInit } from '@angular/core';
import { SiemAlertsData } from './siem-alerts-data';
import { timePeriods } from './timePeriods';
import { SiemAlertsService } from './siem-alerts.service';
import { Router, ActivatedRoute } from '@angular/router';
import { formatDate } from '@angular/common';
import { NbToastrService } from '@nebular/theme';
import { LocalS } from 'app/auth/utils/Locstorage';
import { LocalDataSource } from 'ng2-smart-table';
import { SiemAlertsChartData } from './siem-alerts-chart-data';
import { NbThemeService } from '@nebular/theme';
import { DatePipe } from '@angular/common';
import { SiemAlertsCounttData } from './siem-alerts-count-data';
import { interval } from 'rxjs';
import { SiemAlertDetailsComponent } from './siem-alert-details/siem-alert-details.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TopMitreTacticData } from './siem-mitre-chart-data';
import { AgentVulnerabilityData } from './siem-vulnerability-data';
import { SiemAgentDetailsComponent } from './siem-agent-details/siem-agent-details.component';
import { SiemAlertsCountTableData } from './siem-alerts-count-table-data';
import { SiemAlertCountDetailsComponent } from './siem-alert-count-details/siem-alert-count-details.component';
import { TopAgentDetailsComponent } from './top-agent-details/top-agent-details.component';
import { TopMitreTacticsDetailsComponent } from './top-mitre-tactics-details/top-mitre-tactics-details.component';
import { DeviceInfo } from 'app/pages/devices/deviceInfo';
import { AlertsService } from 'app/pages/alerts/alerts.service';


@Component({
  selector: 'siem-alerts',
  templateUrl: './siem-alerts.component.html',
  styleUrls: ['./siem-alerts.component.scss'],
  providers: [LocalS]

})

export class SiemAlertsComponent implements AfterViewInit, OnDestroy, OnInit {

 
  colorPalette = ['#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA'];
  colorPalette2 = ['#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3'];
  colorPalette3 = ['#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f'];
  colorPalette4 = ['#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293'];
  colorPalette5 = ['#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3'];
  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  rows = [{ name: "Last 100 Rows", value: "100" }, { name: "Last 500 Rows", value: "500" }, { name: "Last 750 Rows", value: "750" }, { name: "Last 1000 Rows", value: "1000" }, { name: "Last 5000 Rows", value: "5000" }, { name: "All Rows", value: "all" }];
  selectedRows = this.rows[0].value;
  selectedAgent = "001";
  siemTable = [];
  siemTable1 = [];
  alertDateZoomed: boolean = false;
  alertLevelZoomed: boolean = false;
  topMitricZoomed: boolean = false;
  topAgentZoomed: boolean = false;
  alertsTopAgentZoomed: boolean = false;
  devices = [];
  selectedCustomer = null;
  selectedDevice = null;
  activeCount = 0;
  disconnectedCount = 0;

  toggleAlertDateZoom() {
    this.alertDateZoomed = !this.alertDateZoomed;
  }

  toggleAlertLevelZoom() {
    this.alertLevelZoomed = !this.alertLevelZoomed;
  }

  toggleTopMetricZoom() {
    this.topMitricZoomed = !this.topMitricZoomed;
  }

  toggleTopAgentZoom() {
    this.topAgentZoomed = !this.topAgentZoomed;
  }
  toggleAlertTopAgentZoom() {
    this.alertsTopAgentZoomed = !this.alertsTopAgentZoomed;
  }




  siemDetailsTable = [];
  vulnerabilityTable = [];
  agentStateTable = [];
  timeIntervals = timePeriods;
  selectedItem = this.timeIntervals[7].value;
  selectedItem2 = this.timeIntervals[0].value;
  loading = false;
  loading1 = false;
  loading2 = false;
  loading3 = false;
  loading4 = false;
  loading5 = false;
  loading6 = false;
  loading7 = false;
  loading9 = false;
  loading10 = false;
  siem_start_time = ""
  siem_end_time = ""
  source: LocalDataSource
  source_vulnerability: LocalDataSource
  theme = '';
  themeOption: any;
  themeOption2: any;
  themeSub: any;
  isDark = false;
  timeFormat: any;
  time: any;
  sub: any;
  appUsageOption: any;
  alerts_total: number;
  alerts_gt12: number;
  alerts_9to12: number;
  alerts_5to8: number;
  alerts_0to4: number;
  alerts_authsuccess: number;
  alerts_authfailure: number;
  agents_active: number;
  agents_inactive: number;
  toogle: boolean = true;
  minimize = { height: '1.5rem', position: 'fixed', bottom: 0, overflow: 'hidden' }
  maximize = { height: '100vh' }
  active_agemts = [];



  alertCountInstance: any;
  alerts = [];
  alertNumbers: any;
  alertsCountData = [];
  alert_time_stamp = [];

  alertEvolInstance: any;
  alertsEvolTime = [];
  alertEvolNumbers: any;
  alertsEvolData = [];
  alertEvolLegend = [];

  alertTopEvolInstance: any;
  alertsTopEvolTime = [];
  alertTopEvolNumbers: any;
  alertsTopEvolData = [];
  alertTopEvolLegend = [];


  topAgentOption: any;
  alertTopAgentInstance: any;
  alertsTopAgents = [];
  alertsTopAgentData = [];
  highlightedTopAgents = {};
  token: any;


  topMitreOption: any;
  alertTopMitreInstance: any;
  alertsTopMitreTactics = [];
  alertsTopMitreData = [];
  highlightedTopMitre = {};

  alertDetailsMain : LocalDataSource;
  alertCountDetailsMain : LocalDataSource;
  alertsAuthMain : LocalDataSource;
  agentStates:LocalDataSource;
  mitreEvolInstance: any;
  mitreEvolTime = [];
  mitreEvolNumbers: any;
  mitreEvolData = [];
  mitreEvolLegend = [];

  agents = [];

  settings = {
    columns: {
      alert_time: {
        title: 'Time',
        width: '15%'
      },
      alert_agent: {
        title: 'Agent Name',
        width: '7%'
      },
      alert_description: {
        title: 'Description',
        width: '25%'
      },
      alert_level: {
        title: 'Level',
        width: '2%'
      },
      alert_rule: {
        title: 'Rule ',
        width: '8%'
      },
    },
    mode: "external",
    actions: {
      add: false,
      edit: false,
      delete: false,
    },
    pager: {
      display: false
    },
    noDataMessage: "No Data Available"
  };


  vulner_header = {

    //Name, Version, Architecture, Severity, CVE, CVSS2 Score, CVSS3 Score, Detection Time  
    columns: {
      vul_name: {
        title: 'Name',
        width: '40%',
      },
      vul_agent: {
        title: 'Version',
        width: '6%',
      },
      vul_architecture: {
        title: 'Arch',
        width: '10px',
      },
      vul_severity: {
        title: 'Severity',
        width: '15%',
      },
      vul_cve: {
        title: 'CVE',
        width: '30%',
      },
      vul_cvss2: {
        title: 'CVSS2 Score',
      },
      vul_cvss3: {
        title: 'CVSS3 Score',
      },
      vul_deltime: {
        title: 'Detection Time',
      },
    },
    mode: "external",
    actions: {
      add: false,
      edit: false,
      delete: false,
    },
    pager: {
      display: false
    },
    noDataMessage: "No Data Available"
  };


  onAppUsageChartInit(e: any) {
    this.alertCountInstance = e;
  }

  onAlertEvolChartInit(e: any) {
    this.alertEvolInstance = e;
  }

  onTopAgentChartInit(e: any) {
    this.alertTopAgentInstance = e;

  }

  onAlertTopEvolChartInit(e: any) {
    this.alertTopEvolInstance = e;
  }

  onTopMitreChartInit(e: any) {
    this.alertTopMitreInstance = e;
  }

  // Alert numbers chart
  baseOptions = { //bar chart
    color: this.colorPalette,
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        var result = params[0].axisValueLabel + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value;
        });
        return result;
      },
      axisPointer: {
        type: 'shadow'
      },
      textStyle: {
        fontSize: 8
      }
    },
    legend: {
      show: false,
    },
    grid: {
      left: '4%',
      right: '7%',
      top: '2%',
      bottom: '7%',
      containLabel: true,
    },
    xAxis: {
      name: 'Date Hour',
      axisTick: false,
      nameLocation: 'middle',
      nameGap: 18,
      axisLabel: {
        fontSize: 10,
      },
      data: this.alertsEvolTime,
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}'
      },
      name: 'Alerts',
      nameLocation: 'middle',
      nameGap: 50
    },
    series: [{
      name: 'Number of Alerts',
      type: 'bar',
      data: this.alertsCountData,
      animationDelay: function (idx) {
        return idx * 10;
      }
    }]
  };


  // Alert type count evol chart

  baseOptions1 = { //line chart
    // title: {
    //   text: 'Alerts By Level',
    //   textStyle: {
    //     fontSize:12
    //   }    
    // },
    color: this.colorPalette,
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      textStyle: {
        fontSize: 8
      }
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      right: 1,
      color: this.colorPalette,
      icon: 'roundRect'
    },
    grid: {
      left: '4%',
      right: '7%',
      top: '2%',
      bottom: '7%',
      containLabel: true,
    },
    xAxis: {
      name: 'Date Hour',
      axisTick: false,
      nameLocation: 'middle',
      nameGap: 17,
      axisLabel: {
        fontSize: 10,
      },
      data: this.alertsEvolTime,
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}'
      },
      name: 'Alerts',
      nameLocation: 'middle',
      nameGap: 50
    },
    series: [{
      name: 'Alert Level',
      type: 'line',
      data: this.alertsEvolData,
      animationDelay: function (idx) {
        return idx * 10;
      }
    }]
  };


  //Top agents chart
  baseOptions2 = { //pie charts
    title: {
     // text: 'Top Agents',
      textStyle: {
        fontSize:12
      }    
    },
    color: this.colorPalette4,
    tooltip: {
      trigger: 'item',
      formatter: function (params) {
        var result = params[0].axisValueLabel + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value;
        });
        return result;
      },
      textStyle: {
        fontSize: 8
      }
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      right: 2,
      top: 1,
      bottom: 1,
      data: this.alertsTopAgents,
      selected: this.highlightedTopAgents
    },
    grid: {
      left: '2%',
      right: '3%',
      top: '15%',
      bottom: '50',
      containLabel: true,
    },
    series: [{
      name: 'Users',
      type: 'pie',
      radius: '60%',
      center: ['40%', '50%'],
      startAngle: 180,
      clockwise: false,
      data: this.alertsTopAgentData,
      tooltip: {
        formatter: '{b}: {c} ({d}%)'
      },
      label: {
        formatter: "{b}: {c}",
      },
      labelLine: {
        show: true,
        length: 10,
        length2: 10,
      },
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2
      }
    }],
  };




  // Alert counts of top 5 agents

  baseOptions3 = { //line chart
    // title: {
    //   text: 'Alerts by Top Agents',
    //   textStyle: {
    //     fontSize:12
    //   }    
    // },
    color: this.colorPalette2,
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      textStyle: {
        fontSize: 8
      }
    },
    legend: {
      type: 'scroll',
     // orient: 'vertical',
     // right: 1,
     icon:'circle'
    },
    grid: {
      left: '2%',
      right: '0%',
      top: '15%',
      bottom: '10',
      containLabel: true,
    },
    xAxis: {
      name: 'Date Hour',
      axisTick: false,
      nameLocation: 'middle',
      nameGap: 16,
      axisLabel: {
        fontSize:10, 
      },
      data: this.alertsTopEvolTime,
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}'
      },
      name: 'Alerts',
      nameLocation: 'middle',
      nameGap: 40
    },
    series: [{
      name: 'Users',
      type: 'line',
      data: this.alertsTopEvolData,
      animationDelay: function (idx) {
        return idx * 10;
      }
    }]
  };


  //Top agents chart
  baseOptions4 = { //pie charts
    color: this.colorPalette4,
    tooltip: {
      trigger: 'item',
      formatter: function (params) {
        var result = params[0].axisValueLabel + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value;
        });
        return result;
      },
      textStyle: {
        fontSize: 10
      }
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      right: 1,
      top: 1,
      data: this.alertsTopMitreTactics,
      selected: this.highlightedTopMitre
    },
    grid: {
      left: '3%',
      right: '25%',
      containLabel: true,
    },
    series: [{
      name: 'MitreTactivcs',
      type: 'pie',
      radius: '40%',
      center: ['40%', '50%'],
      startAngle: 180,
      clockwise: false,
      data: this.alertsTopMitreData,
      tooltip: {
        formatter: '{b}: {c} ({d}%)'
      },
      label: {
        formatter: "{b}: {c}",
      },
      labelLine: {
        show: true,
        length: 10,
        length2: 10,
      },
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2
      }
    }],
  };


  baseOptions5 = { //line chart mitre evol
    color: this.colorPalette,
    title: {
      text: 'Mitre Tactics Alerts',
      textStyle: {
        fontSize:12
      }    
    },   
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      right: 1,
    },
    grid: {
      left: '2%',
      right: '30%',
      top: '15%',
      bottom: '10',
      containLabel: true,
    },
    xAxis: {
      name: 'Date Hour',
      axisTick: false,
      nameLocation: 'middle',
      nameGap: 17,
      axisLabel: {
        fontSize:10, 
      },
      data: this.mitreEvolTime,
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}'
      },
      name: 'Alerts',
      nameLocation: 'middle',
      nameGap: 40
    },
    series: [{
      name: 'Mitre Tactics',
      type: 'line',
      data: this.mitreEvolData,
      animationDelay: function (idx) {
        return idx * 10;
      }
    }]
  };

  isCollapsed = false;

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

  options = this.baseOptions;
  options1 = this.baseOptions1;
  options2 = this.baseOptions2;
  options3 = this.baseOptions3;
  options4 = this.baseOptions4;
  options5 = this.baseOptions5;

  constructor(private route: ActivatedRoute, private alertService: AlertsService,private router: Router, private local: LocalS, private siemalertservice: SiemAlertsService, private themeService: NbThemeService, public datepipe: DatePipe, private toastrService: NbToastrService, private modalService: NgbModal) {
    this.source = new LocalDataSource();
    this.alertDetailsMain = new LocalDataSource();
    this.alertCountDetailsMain = new LocalDataSource();
    this.alertsAuthMain = new LocalDataSource();
    this.source_vulnerability = new LocalDataSource();
    this.agentStates = new LocalDataSource();
    this.getTheme();
    this.selectedCustomer = LocalS.getCID();
  }

  reloadCurrentPage() {
    window.location.reload()
  }

  

  getDevices() {
    this.devices = [];
    this.alertService.getAllDevices().subscribe((data: DeviceInfo[]) => {
      data.forEach(result => {
        this.devices = [...this.devices, { name: result.device_name, id: result.device_id }];
        this.selectedDevice = this.devices[0].id;
      });
      this.getAlertsTotalCnt(interval, this.siem_start_time, this.siem_end_time, this.selectedCustomer,this.selectedDevice)
      this.getAlertGt12Cnt(interval, this.siem_start_time, this.siem_end_time, this.selectedCustomer,this.selectedDevice)
      this.getAlertsAuthSuccessCnt(interval, this.siem_start_time, this.siem_end_time,this.selectedCustomer,this.selectedDevice)
      this.getAgentStatus(this.selectedCustomer,this.selectedDevice)
      this.getAlertsAuthFailureCnt(interval,this.siem_start_time, this.siem_end_time,this.selectedCustomer,this.selectedDevice)
      this.getAlertNumbersChart(interval, this.siem_start_time, this.siem_end_time,this.selectedCustomer,this.selectedDevice)
      this.getAlertEvolChart(interval, this.siem_start_time, this.siem_end_time,this.selectedCustomer,this.selectedDevice)
      this.getTopMitrTacticChart(interval, this.siem_start_time, this.siem_end_time,this.selectedCustomer,this.selectedDevice)
      this.getTopAgentChart(interval, this.siem_start_time, this.siem_end_time,this.selectedCustomer,this.selectedDevice)
      this.getAlertTopEvolChart(interval, this.siem_start_time, this.siem_end_time,this.selectedCustomer,this.selectedDevice)
      this. getAlertDetailsData()
      this.getAgentvulnerabilities()
      this.getAlertDataPopup();
    });
  }

  ngAfterViewInit() {
    this.timeFormat = LocalS.getCurrentTime();
    this.time = this.siemalertservice.currentTime.subscribe((value: string) => {
      if (value != null) {
        this.reloadCurrentPage()
      }
    })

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

      this.themeOption2 = {
        backgroundColor: echartColors.bg,
        legend: {
          textStyle: {
            color: echartColors.textColor,
          },
          pageTextStyle: {
            color: echartColors.textColor,
          },
        },
        series: [{
          itemStyle: {
            emphasis: {
              shadowColor: echartColors.itemHoverShadowColor,
            },
          },
          label: {
            normal: {
              textStyle: {
                color: echartColors.textColor,
              },
            },
          },
          labelLine: {
            normal: {
              lineStyle: {
                color: echartColors.axisLineColor,
              },
            },
          },
        }],
      };
      if (typeof this.alertCountInstance != 'undefined') {
        this.alertCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.alertCountInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.alertEvolInstance != 'undefined') {
        this.alertEvolInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.alertEvolInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.alertTopEvolInstance != 'undefined') {
        this.alertTopEvolInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.alertTopEvolInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.alertTopAgentInstance != 'undefined') {
        this.alertTopAgentInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.alertTopAgentInstance.setOption(this.themeOption2); }, 1000);
      }
      if (typeof this.alertTopMitreInstance != 'undefined') {
        this.alertTopMitreInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.alertTopMitreInstance.setOption(this.themeOption2); }, 1000);
      }
    });


    if (this.selectedItem == 'custom') {

      //this.getAlertNumbersChart(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time));
      //this.getAlertEvolChart(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time));
      // this.getTopAgentChart(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time));
      // this.getAlertDetailsData();
      // this.getAlertTopEvolChart(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time));
      //this.getAlertsTotalCnt(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time));
      //this.getAlertGt12Cnt(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time));
      //this.getAlertsAuthSuccessCnt(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time));
     // this.getAlertsAuthFailureCnt(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time));      
      //this.getTopMitrTacticChart(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time));      
      this.getMitreEvolChart(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time));      
      this.getAlertDataPopup();
      this.getAlertAuthentication();
      //setTimeout(() => { this.getAgentDetails() }, 5000);
      //setTimeout(() => { this.getAgentvulnerabilities }, 5000);      
      //this.getAgentvulnerabilities();
    }
    else {
      //this.getAlertNumbersChart(this.selectedItem, this.siem_start_time, this.siem_end_time);
      //this.getAlertEvolChart(this.selectedItem, this.siem_start_time, this.siem_end_time);
      // this.getTopAgentChart(this.selectedItem, this.siem_start_time, this.siem_end_time);
      // this.getAlertDetailsData();
      // this.getAlertTopEvolChart(this.selectedItem, this.siem_start_time, this.siem_end_time);
      //this.getAlertsTotalCnt(this.selectedItem, this.siem_start_time, this.siem_end_time);
      //this.getAlertGt12Cnt(this.selectedItem, this.siem_start_time, this.siem_end_time);
      //this.getAlertsAuthSuccessCnt(this.selectedItem, this.siem_start_time, this.siem_end_time);
      //this.getAlertsAuthFailureCnt(this.selectedItem, this.siem_start_time, this.siem_end_time);
      //this.getTopMitrTacticChart(this.selectedItem, this.siem_start_time, this.siem_end_time);      
      this.getMitreEvolChart(this.selectedItem, this.siem_start_time, this.siem_end_time);      
      this.getAlertDataPopup();
      this.getAlertAuthentication();
     // setTimeout(() => { this.getAgentDetails() }, 5000);
      //setTimeout(() => { this.getAgentvulnerabilities }, 5000);      
      //this.getAgentvulnerabilities();    
    }
  }

  getTheme() {
    this.theme = LocalS.getCurrentTheme();
    return this.theme;
  }

  getAlertDetailsData() {
    if (this.selectedItem != "custom" || this.selectedItem == "custom" && this.siem_start_time && this.siem_end_time) {
      this.siemTable = [];
      let start_time = this.siem_start_time;
      let end_time = this.siem_end_time;
      if (this.selectedItem == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.siem_start_time);
        end_time = this.end_Time_UTC_Conversion(this.siem_end_time);
      }

      this.siemalertservice.getSiemTable(this.selectedItem, this.selectedRows, start_time, end_time,this.selectedCustomer, this.selectedDevice).subscribe((data: SiemAlertsData[]) => {
        data.forEach(result => {
          this.siemTable.push({
            alert_time: result.alert_time,
            alert_agent: result.alert_agent,
            alert_description: result.alert_description,
            alert_level: result.alert_level,
            alert_rule: result.alert_rule,
          });
        });
        this.source.load(this.siemTable);
      });
    }

  }


  getAlertsTotalCnt(selectedItem, siem_start_time, siem_end_time, selectedCustomer, selectedDevice) {
    let interval =this.selectedItem
    this.loading5 = true;
    this.siemalertservice.getAlertCounts(interval, siem_start_time, siem_end_time,selectedCustomer, selectedDevice).subscribe((data: SiemAlertsCounttData[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          this.alerts_total = result.count;
        });
      } else {

      }

      this.loading5 = false;
    });
  }


  getAlertGt12Cnt(selectedItem, siem_start_time, siem_end_time, selectedCustomer, selectedDevice) {
    let interval =this.selectedItem
    this.loading6 = true;
    this.siemalertservice.getAlertgt12(interval, siem_start_time, siem_end_time,selectedCustomer, selectedDevice).subscribe((data: SiemAlertsCounttData[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          this.alerts_gt12 = result.count;
        });
      } else {

      }
      this.loading6 = false;
    });

    this.siemalertservice.getAlert9to12(interval, siem_start_time, siem_end_time,selectedCustomer, selectedDevice).subscribe((data: SiemAlertsCounttData[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          this.alerts_9to12 = result.count;
        });
      } else {

      }


      this.loading = false;
    });
    this.siemalertservice.getAlert5to8(interval, siem_start_time, siem_end_time,selectedCustomer, selectedDevice).subscribe((data: SiemAlertsCounttData[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          this.alerts_5to8 = result.count;
        });
      } else {

      }
      this.loading = false;
    });
    this.siemalertservice.getAlert0to4(interval, siem_start_time, siem_end_time,selectedCustomer, selectedDevice).subscribe((data: SiemAlertsCounttData[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          this.alerts_0to4 = result.count;
        });
      } else {

      }
      this.loading = false;
    });
  }

  getToken() {
    this.loading = true;
    this.siemalertservice.getToken().subscribe((data: SiemAlertsCounttData[]) => {
      //console.log(data);
      this.token = data;
    });
  }

  // getAgentDetails() {
  //   if (this.token != '') {
  //     this.siemalertservice.getAgentDetails(this.token).subscribe((data: SiemAlertsCounttData[]) => {
  //       //console.log(data);
  //       this.agents = data;
  //      // console.log(this.selectedAgent);
  //       this.getAgentvulnerabilities();
  //       //this.getAgentStatus();
  //       this.selectedAgent = this.agents[2][0]['id'];
  //     });
  //   }
  // }
  getAgentStatus(selectedCustomer, selectedDevice) {
    this.siemalertservice.getAgentDetails(selectedCustomer, selectedDevice).subscribe((data: SiemAlertsCounttData[]) => {
        this.agents = data;
         this.activeCount = 0;
        this.disconnectedCount = 0;
        this.agentStateTable = []; // Clear previous data
        this.agents.forEach(agent => {
            if (agent.siem_agent_status === "active") {
                this.activeCount++;
                this.agentStateTable.push({
                    agent_name: agent.siem_agent_name,
                    agent_ip: agent.siem_agent_ip,
                    id: agent.siem_agent_id,
                    agent_group: agent.siem_agent_group,
                    agent_status: "Active",
                    agent_location: agent.siem_agent_location
                });
            } else if (agent.siem_agent_status === "disconnected") {
                this.disconnectedCount++;
                this.agentStateTable.push({
                    agent_name: agent.siem_agent_name,
                    agent_ip: agent.siem_agent_ip,
                    id: agent.siem_agent_id,
                    agent_group: agent.siem_agent_group,
                    agent_status: "Disconnected",
                    agent_location: agent.siem_agent_location
                });
            }
        });
        this.active_agemts = this.agentStateTable; 
    });
  }

  getAgentvulnerabilities() {
    this.vulnerabilityTable = []; // Clear old data
    this.siemalertservice.getAgentVulnerability(this.selectedAgent, this.selectedCustomer, this.selectedDevice)
      .subscribe((data: AgentVulnerabilityData[]) => {
        if (data.length > 0) {
          // console.log("AgentVulnerability")
          data.forEach(result => {
            this.vulnerabilityTable.push({
              vul_name: result.name,
              vul_agent: result.version,
              vul_architecture: result.architecture,
              vul_severity: result.severity,
              vul_cve: result.cve,
              vul_cvss2: result.cvss2_score,
              vul_cvss3: result.cvss3_score,
              vul_deltime: result.updated,
            });
          });
  
          // Sort based on severity
          const severityOrder = ['Critical', 'High', 'Medium', 'Low'];
          this.vulnerabilityTable.sort((a, b) => {
            return severityOrder.indexOf(a.vul_severity) - severityOrder.indexOf(b.vul_severity);
          });
  
          
          this.source_vulnerability.load(this.vulnerabilityTable);
        } else {
          // No data available
          this.source_vulnerability.load([]); // Clear the table or show a message
        }
      }, error => {
        console.error('Error fetching vulnerabilities:', error);
      });
  }
  getAlertsAuthSuccessCnt(selectedItem, siem_start_time, siem_end_time,selectedCustomer,selectedDevice) {
    let interval =this.selectedItem
    this.loading = true;
    this.siemalertservice.getAlertAuthSuccess(interval, siem_start_time, siem_end_time,selectedCustomer,selectedDevice).subscribe((data: SiemAlertsCounttData[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          this.alerts_authsuccess = result.count;
        });
      } else {

      }
      this.loading = false;
    });
  }
  getAlertsAuthFailureCnt(selectedItem, siem_start_time, siem_end_time,selectedCustomer,selectedDevice) {
    let interval =this.selectedItem
    this.loading = true;
    this.siemalertservice.getAlertAuthFailure(interval, siem_start_time, siem_end_time,selectedCustomer,selectedDevice).subscribe((data: SiemAlertsCounttData[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          this.alerts_authfailure = result.count;
        });
      } else {
        this.alerts_authfailure = 0;
      }

      this.loading = false;
    });
  }


  getAlertNumbersChart(selectedItem, siem_start_time, siem_end_time, selectedCustomer,selectedDevice) {
    this.alerts = [];
    let interval =this.selectedItem
    this.alertsCountData = [];
    this.alert_time_stamp = []
    if (this.alertCountInstance) {
      this.alertCountInstance.setOption(this.baseOptions, true);
      this.alertCountInstance.setOption(this.themeOption);
    }

    this.loading = true;
    this.siemalertservice.getAlertCountChart(interval, siem_start_time, siem_end_time,selectedCustomer, selectedDevice).subscribe((data: SiemAlertsChartData[]) => {
      //console.log(data)
      if (data.length != 0) {
        data.forEach(result => {
          this.alerts.push(result.alert_time);
          this.alertsCountData.push(result.alert_count);
          this.alert_time_stamp.push(result.timestamp)
        });

        this.alertNumbers = { xAxis: { data: this.alerts }, series: [{ data: this.alertsCountData }] };
      } else {
        this.alerts.push("No Data");
        this.alertsCountData.push({ name: "No Data", value: 0 });
        this.alertNumbers = { xAxis: { data: this.alerts }, series: [{ data: this.alertsCountData }] };
      }
      this.loading = false;
    });
  }

  getAlertReportTable(event) {
    const dataIndex = event.dataIndex;
    const timestamp = this.alert_time_stamp[dataIndex];
    //console.log(timestamp, event.name, event.value);
  
    this.siemalertservice.getAlertCountChartDetails(timestamp).subscribe((data: SiemAlertsCountTableData[]) => {
     // console.log(data);
      const activeModal = this.modalService.open(SiemAlertCountDetailsComponent, { windowClass: 'my-class' });
      activeModal.componentInstance.alertDetails = data;
    });
  }
  
  
  getAlertEvolChart(selectedItem, siem_start_time, siem_end_time,selectedCustomer, selectedDevice) {
    let interval =this.selectedItem
    this.alertsEvolTime = [];
    this.alertsEvolData = [];
    this.alertEvolLegend = [];
    if (this.alertEvolInstance) {
      this.alertEvolInstance.setOption(this.baseOptions, true);
      this.alertEvolInstance.setOption(this.themeOption);
    }

    this.loading1 = true;
    this.siemalertservice.getAlertEvolChart(interval, siem_start_time, siem_end_time,selectedCustomer, selectedDevice).subscribe((data: SiemAlertsChartData[]) => {

      if (data.length != 0) {
        let tempData = {};
        data.forEach(result => {
          let date = result.alert_time;
          this.alertsEvolTime.push(result.alert_time);
          try {
            tempData[result.alert_rule].push([date, result.alert_count_level_chart]);
          } catch {
            tempData[result.alert_rule] = [];
            tempData[result.alert_rule].push([date, result.alert_count_level_chart]);
          }
        });
        let unipciDataTime = Array.from(new Set(this.alertsEvolTime))

        Object.keys(tempData).forEach(key => {
          this.alertEvolLegend.push(key);
          this.alertsEvolData.push({ name: key, type: 'line', showSymbol: false, data: tempData[key] });
        });
        this.alertEvolNumbers = { legend: { data: this.alertEvolLegend }, xAxis: { data: unipciDataTime }, series: this.alertsEvolData };
      } else {
        this.alertsEvolTime.push("No Data");
        this.alertsEvolData.push({ name: "No Data", value: 0 });
        this.alertEvolNumbers = { xAxis: { data: this.alertsEvolTime }, series: [{ data: this.alertsEvolData }] };
      }
      this.loading1 = false;
    });
  }


  getTopAgentChart(selectedItem, siem_start_time, siem_end_time,selectedCustomer, selectedDevice) {
    let interval =this.selectedItem
    this.alertsTopAgents = [];
    this.alertsTopAgentData = [];
    if (this.alertTopAgentInstance) {
      this.alertTopAgentInstance.setOption(this.baseOptions2, true);
      this.alertTopAgentInstance.setOption(this.themeOption2);
    }

    this.loading2 = true;
    this.siemalertservice.getAlertTopAgentsChart(interval, siem_start_time, siem_end_time,selectedCustomer, selectedDevice).subscribe((data: SiemAlertsChartData[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          this.alertsTopAgents.push(result.alert_agent);
          this.alertsTopAgentData.push({ name: result.alert_agent, value: (result.alert_count) });
          this.highlightedTopAgents[result.alert_agent] = true;
        });
        this.topAgentOption = { color: this.colorPalette2, legend: { data: this.alertsTopAgents, selected: this.highlightedTopAgents }, series: [{ data: this.alertsTopAgentData }] };
      } else {
        this.alertsEvolTime.push("No Data");
        this.alertsEvolData.push({ name: "No Data", value: 0 });
        this.topAgentOption = { color: this.colorPalette2, legend: { data: this.alertsTopAgents, selected: this.highlightedTopAgents }, series: [{ data: this.alertsTopAgentData }] };
      }
      this.loading2 = false;
    });
  }


  getTopMitrTacticChart(selectedItem, siem_start_time, siem_end_time, selectedCustomer, selectedDevice) {
    let interval =this.selectedItem
//console.log("getTopMitrTacticChart", siem_start_time, siem_end_time,  interval)
    this.alertsTopMitreTactics = [];
    this.alertsTopMitreData = [];
    if (this.alertTopMitreInstance) {
      this.alertTopMitreInstance.setOption(this.baseOptions4, true);
      this.alertTopMitreInstance.setOption(this.themeOption2);
    }

    this.loading3 = true;
    this.siemalertservice.getTopMitreTactics(interval, siem_start_time, siem_end_time,selectedCustomer, selectedDevice).subscribe((data: TopMitreTacticData[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          this.alertsTopMitreTactics.push(result.tactic_name);
          this.alertsTopMitreData.push({ name: result.tactic_name, value: (result.tactic_count) });
          this.highlightedTopMitre[result.tactic_name] = true;
        });
        this.topMitreOption = { color: this.colorPalette2, legend: { data: this.alertsTopMitreTactics, selected: this.highlightedTopMitre }, series: [{ data: this.alertsTopMitreData }] };
      } else {
        this.alertsTopMitreTactics.push("No Data");
        this.alertsTopMitreData.push({ name: "No Data", value: 0 });
        this.topMitreOption = { color: this.colorPalette2, legend: { data: this.alertsTopMitreTactics, selected: this.highlightedTopMitre }, series: [{ data: this.alertsTopMitreData }] };
      }
      this.loading3 = false;
    });
  }

  getMitreEvolChart(interval, siem_start_time, siem_end_time) {
    this.mitreEvolTime = [];
    this.mitreEvolData = [];
    this.mitreEvolLegend = [];
    if (this.mitreEvolInstance) {
      this.mitreEvolInstance.setOption(this.baseOptions5, true);
      this.mitreEvolInstance.setOption(this.themeOption);
    }

    this.loading1 = true;
    this.siemalertservice.getMitreTacticsDetails(interval, siem_start_time, siem_end_time).subscribe((data: SiemAlertsChartData[]) => {

      if (data.length != 0) {
        let tempData = {};
        data.forEach(result => {
          let date = result.tactic_time;
          this.mitreEvolTime.push(result.tactic_time);
          try {
            tempData[result.tactic_name].push([date, result.tactic_count_chart]);
          } catch {
            tempData[result.tactic_name] = [];
            tempData[result.tactic_name].push([date, result.tactic_count_chart]);
          }
        });
        let unimitreDataTime = Array.from(new Set(this.mitreEvolTime))

        Object.keys(tempData).forEach(key => {
          this.mitreEvolLegend.push(key);
          this.mitreEvolData.push({ name: key, type: 'line', showSymbol: false, data: tempData[key] });
        });
        this.mitreEvolNumbers = { legend: { data: this.mitreEvolLegend }, xAxis: { data: unimitreDataTime }, series: this.mitreEvolData };
      } else {
        this.mitreEvolTime.push("No Data");
        this.mitreEvolData.push({ name: "No Data", value: 0 });
        this.mitreEvolNumbers = { xAxis: { data: this.mitreEvolTime }, series: [{ data: this.mitreEvolData }] };
      }
      this.loading1 = false;
    });
  }


  getAlertTopEvolChart(selectedItem, siem_start_time, siem_end_time,selectedCustomer, selectedDevice) {
    let interval =this.selectedItem
    this.alertsTopEvolData = [];
    this.alertTopEvolLegend = [];
    this.alertsTopEvolTime = [];
    if (this.alertTopEvolInstance) {
      this.alertTopEvolInstance.setOption(this.baseOptions3, true);
      this.alertTopEvolInstance.setOption(this.themeOption);
    }

    this.loading4 = true;
    this.siemalertservice.getAlertTopEvolChart(interval, siem_start_time, siem_end_time,selectedCustomer, selectedDevice).subscribe((data: SiemAlertsChartData[]) => {

      if (data.length != 0) {
        let tempData = {};
        data.forEach(result => {
          let date = result.alert_time;
          this.alertsTopEvolTime.push(result.alert_time);
          try {
            tempData[result.alert_agent].push([date, result.alert_count_agent_chart]);
          } catch {
            tempData[result.alert_agent] = [];
            tempData[result.alert_agent].push([date, result.alert_count_agent_chart]);
          }
        });

        Object.keys(tempData).forEach(key => {
          this.alertTopEvolLegend.push(key);
          this.alertsTopEvolData.push({ name: key, type: 'line', showSymbol: false, data: tempData[key] });
        });
        this.alertTopEvolNumbers = { legend: { data: this.alertTopEvolLegend }, xAxis: { data: this.alertsTopEvolTime }, series: this.alertsTopEvolData };

      } else {
        this.alertsTopEvolTime.push("No Data");
        this.alertsTopEvolData.push({ name: "No Data", value: 0 });
        this.alertTopEvolNumbers = { xAxis: { data: this.alertsTopEvolTime }, series: [{ data: this.alertsTopEvolData }] };
      }
      this.loading4 = false;
    });
  }

  start_Time_UTC_Conversion(custom_start_date_time) {
    var start_date_time = new Date(custom_start_date_time);
    var start_time_string = start_date_time.getUTCFullYear() + "-" + (start_date_time.getUTCMonth() + 1) + "-" + start_date_time.getUTCDate() + " " + start_date_time.getUTCHours() + ":" + start_date_time.getUTCMinutes();
    return start_time_string;
  }

  end_Time_UTC_Conversion(custom_end_date_time) {
    var end_date_time = new Date(custom_end_date_time);
    var end_time_string = end_date_time.getUTCFullYear() + "-" + (end_date_time.getUTCMonth() + 1) + "-" + end_date_time.getUTCDate() + " " + end_date_time.getUTCHours() + ":" + end_date_time.getUTCMinutes();
    return end_time_string;
  }
  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }

  ngOnInit(): void {
    this.getToken();
    this.getDevices();
  }

  updateSelectedTime(interval) {
    this.selectedItem = interval;
    if (this.selectedItem != "custom") {
      this.getAlertNumbersChart(this.selectedItem, this.siem_start_time, this.siem_end_time,this.selectedCustomer, this.selectedDevice);
      this.getAlertEvolChart(this.selectedItem, this.siem_start_time, this.siem_end_time,this.selectedCustomer, this.selectedDevice);
       this.getTopAgentChart(this.selectedItem, this.siem_start_time, this.siem_end_time,this.selectedCustomer, this.selectedDevice);
       this.getAlertDetailsData();
       this.getAlertTopEvolChart(this.selectedItem, this.siem_start_time, this.siem_end_time,this.selectedCustomer, this.selectedDevice);
      this.getAlertsTotalCnt(this.selectedItem, this.siem_start_time, this.siem_end_time,this.selectedCustomer, this.selectedDevice);
      this.getAlertGt12Cnt(this.selectedItem, this.siem_start_time, this.siem_end_time,this.selectedCustomer, this.selectedDevice);
      this.getAlertsAuthSuccessCnt(this.selectedItem, this.siem_start_time, this.siem_end_time,this.selectedCustomer, this.selectedDevice);
      this.getAlertsAuthFailureCnt(this.selectedItem, this.siem_start_time, this.siem_end_time,this.selectedCustomer, this.selectedDevice);
      this.getAlertDataPopup();
      this.getAlertAuthentication();
      this.getTopMitrTacticChart(this.selectedItem, this.siem_start_time, this.siem_end_time,this.selectedCustomer, this.selectedDevice)
    } else {

    }
  }


  siemCustomData() {
    this.getAlertNumbersChart(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time),this.selectedCustomer, this.selectedDevice);
    this.getAlertEvolChart(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time),this.selectedCustomer, this.selectedDevice);
     this.getTopAgentChart(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time),this.selectedCustomer, this.selectedDevice);
     this.getAlertDetailsData();
     this.getAlertTopEvolChart(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time),this.selectedCustomer, this.selectedDevice);
    this.getAlertsTotalCnt(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time),this.selectedCustomer, this.selectedDevice);
    this.getAlertGt12Cnt(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time),this.selectedCustomer, this.selectedDevice);
    this.getAlertsAuthSuccessCnt(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time),this.selectedCustomer, this.selectedDevice);
    this.getAlertsAuthFailureCnt(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time),this.selectedCustomer, this.selectedDevice);
    this.getTopMitrTacticChart(this.selectedItem, this.start_Time_UTC_Conversion(this.siem_start_time), this.end_Time_UTC_Conversion(this.siem_end_time),this.selectedCustomer, this.selectedDevice)
  }

  // getAlertDetails() {
  //   const activeModal = this.modalService.open(SiemAlertDetailsComponent, { windowClass: 'my-class' });
  //   activeModal.componentInstance.alertDetails = this.alertDetailsMain;
  // }


  getAgentStateDetails() {
    const activeModal = this.modalService.open(SiemAgentDetailsComponent, { size: 'lg', backdrop: 'static' });
    activeModal.componentInstance.agentStateDetails = this.agentStateTable;
    activeModal.componentInstance.activeAgents = this.agents_active;
    activeModal.componentInstance.inactiveAgents = this.agents_inactive;
  }


  getAlertDataPopup() {
    let start_time = this.siem_start_time;
    let end_time = this.siem_end_time;
    if (this.selectedItem == 'custom') {
      start_time = this.start_Time_UTC_Conversion(this.siem_start_time);
      end_time = this.end_Time_UTC_Conversion(this.siem_end_time);
    }

    this.siemalertservice.getSiemTable(this.selectedItem, this.selectedRows, start_time, end_time,this.selectedCustomer, this.selectedDevice).subscribe((data: SiemAlertsData[]) => {
      data.forEach(result => {
        //const customer = this.customers.find(customer =>customer.id === result.siem_alert_customer_id)
        this.siemTable.push({
          alert_time: result.alert_time,
          alert_agent: result.alert_agent,
         // company:customer.name,
          location:result.siem_alert_agent_location,
          alert_description: result.alert_description,
          alert_level: result.alert_level,
          alert_rule: result.alert_rule,
        });
      });
      this.source.load(this.siemTable);
    });
    return this.siemDetailsTable;
  }

  getAlertAuth() {
    const activeModal = this.modalService.open(SiemAlertDetailsComponent, { windowClass: 'my-class' });
    activeModal.componentInstance.alertDetails = this.alertsAuthMain;
  }

  getAlertAuthentication() {
    let start_time = this.siem_start_time;
    let end_time = this.siem_end_time;
    if (this.selectedItem == 'custom') {
      start_time = this.start_Time_UTC_Conversion(this.siem_start_time);
      end_time = this.end_Time_UTC_Conversion(this.siem_end_time);
    }
    this.siemalertservice.getAlertAuthTable(this.selectedItem, this.selectedRows, start_time, end_time).subscribe((data: SiemAlertsData[]) => {
      data.forEach(result => {
        this.siemDetailsTable.push({
          alert_time: result.alert_time,
          alert_agent: result.alert_agent,
          alert_description: result.alert_description,
          alert_level: result.alert_level,
          alert_rule: result.alert_rule,
        });
        this.alertsAuthMain.append(result)
      });
    });
    return this.siemDetailsTable;
  }



  onPieSliceSelect1(event) {
    if (event) {
      let details = event.data.name;
      let timePeriod = this.selectedItem
      let data = false;
      this.siemalertservice.getAlertDetails(details, timePeriod, this.siem_start_time, this.siem_end_time, this.selectedCustomer , this.selectedDevice).subscribe((data: SiemAlertsData[]) => {
        const activeModal = this.modalService.open(TopAgentDetailsComponent, { size: 'xl', backdrop: 'static' });
        activeModal.componentInstance.details = data;
        activeModal.componentInstance.agentName = details;
      });
    }

  }

  onPieSliceSelect2(event) {
    if (event) {
      let details = event.data.name;
      let timePeriod = this.selectedItem
      let data = false;
      this.siemalertservice.getMitreDetails(details, timePeriod, this.siem_start_time, this.siem_end_time,this.selectedCustomer, this.selectedDevice).subscribe((data: SiemAlertsData[]) => {
        const activeModal = this.modalService.open(TopMitreTacticsDetailsComponent, { size: 'xl', backdrop: 'static' });
        activeModal.componentInstance.details = data;
        activeModal.componentInstance.agentName = details;
      });
    }

  }
  onDeviceChange(selectedCustomer,selectedDevice){
    this.getAlertsTotalCnt(interval, this.siem_start_time, this.siem_end_time, this.selectedCustomer,this.selectedDevice)
    this.getAlertGt12Cnt(interval, this.siem_start_time, this.siem_end_time, this.selectedCustomer,this.selectedDevice)
    this.getAlertsAuthSuccessCnt(interval, this.siem_start_time, this.siem_end_time,this.selectedCustomer,this.selectedDevice)
    this.getAgentStatus(selectedCustomer,selectedDevice)
    this.getAlertsAuthFailureCnt(interval,this.siem_start_time, this.siem_end_time,selectedCustomer,selectedDevice)
    this.getAlertNumbersChart(interval, this.siem_start_time, this.siem_end_time,selectedCustomer,selectedDevice)
    this.getAlertEvolChart(interval, this.siem_start_time, this.siem_end_time,selectedCustomer,selectedDevice)
    this.getTopMitrTacticChart(interval, this.siem_start_time, this.siem_end_time,selectedCustomer,selectedDevice)
    this.getTopAgentChart(interval, this.siem_start_time, this.siem_end_time,selectedCustomer,selectedDevice)
    this.getAlertTopEvolChart(interval, this.siem_start_time, this.siem_end_time,selectedCustomer,selectedDevice)
    this. getAlertDetailsData()
    this.getAgentvulnerabilities()
  }
}

