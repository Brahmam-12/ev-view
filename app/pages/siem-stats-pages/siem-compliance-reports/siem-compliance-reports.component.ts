import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { LocalDataSource } from 'ng2-smart-table';

import { LocalS } from 'app/auth/utils/Locstorage';
import { ActivatedRoute, Router } from '@angular/router';
import { NbThemeService, NbToastrService } from '@nebular/theme';
import { DatePipe } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SiemComplianceData } from './siem-compliance-data';
import { SiemComplianceReportsService } from './siem-compliance-reports.service';
import { title } from 'process';
import { timePeriods, timePeriods1, timePeriods2, timePeriods3 } from '../siem-alerts/timePeriods';
import { SiemComplianceAlertDetailsComponent } from './siem-compliance-alert-details/siem-compliance-alert-details.component';
import { SiemComplianceAlertData } from './siem-compliance-alert-data';
import { DeviceInfo } from 'app/pages/devices/deviceInfo';
import { AlertsService } from 'app/pages/alerts/alerts.service';
import { AnalyticsService } from 'app/pages/analytics/analytics.service';
import { CustomerName } from 'app/pages/details-pages/customerData';
import { TopMitreTacticData } from '../siem-alerts/siem-mitre-chart-data';
import { TopMitreTacticsDetailsComponent } from '../siem-alerts/top-mitre-tactics-details/top-mitre-tactics-details.component';
import { SiemAlertsData } from '../siem-alerts-data';


@Component({
  selector: 'siem-compliance-reports',
  templateUrl: './siem-compliance-reports.component.html',
  styleUrls: ['./siem-compliance-reports.component.scss'],
  providers: [LocalS]

})
export class SiemComplianceReportsComponent implements AfterViewInit, OnDestroy, OnInit {

  colorPalette6 = ["#bc5090", "#ff7f0f", "#59508d", "#2ca02b", "#eb5f5e", "#d62727", "#ffb400", "#9467be", "#133f5c", "#8c554a", "#8c554a", "#e377c2", "#2f86eb", "#7f7f7f", "#26494e", "#bbbd21", "#5558eb", "#16bece", "#7c00b2"]
  colorPalette5 = ['#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', "#76c8c8", "#98d1d1", "#badbdb", "#dedad2", "#e4bcad", "#8c554a", "#e377c2", "#2f86eb", "#7f7f7f",];
  colorPalette = ["#54bebe", "#76c8c8", "#98d1d1", "#badbdb", "#dedad2", "#e4bcad", '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', "#df979e", "#d7658b", "#c80064", "#ffb400", "#d2980d", "#a57c1b", "#786028", "#363445", "#48446e", "#5e569b", "#776bcd", "#9080ff"];
  colorPalette2 = ["#bc5090", '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', "#ff7f0f", "#59508d", "#ff7f0f", "#59508d", "#503f3f", "#333333", "#3c4e4b", "#466964", "#599e94", "#6cd4c5", "#e27c7c", "#a86464", "#6d4b4b", "#776bcd", "#9080ff", "#eb5f5e", "#d62727", "#7c00b2", "#8c554a", "#e377c2", "#2f86eb",];
  colorPalette3 = ["#1984c5", "#22a7f0", '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', "#63bff0", "#a7d5ed", "#e2e2e2", "#e1a692", "#de6e56", "#e14b31", "#c23728", "#2f86eb", "#7f7f7f", "#26494e", "#bbbd21", "#5558eb", "#16bece"];
  colorPalette4 = ["#a57c1b", '#32C5E9', '#67E0E3', "#ff7f0f", "#786028", "#363445", "#48446e", '#37A2DA', '#32C5E9', '#67E0E3', "#ff7f0f", "#59508d", "#ff7f0f", "#59508d", "#2ca02b", "#5e569b", "#776bcd", "#9080ff", "#ffb400", "#d2980d", "#59508d", "#2ca02b", "#eb5f5e", "#d62727", "#ffb400", "#9467be", "#133f5c", "#8c554a", "#a57c1b", "#786028", "#363445", "#8c554a", "#8c554a", "#e377c2", "#2f86eb", "#7f7f7f", "#26494e", "#bbbd21", "#5558eb", "#16bece", "#7c00b2", "#48446e", "#5e569b", "#776bcd", "#9080ff"];
  loadingOpts = {
    text: 'loading',
    color: "#ffff",
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };


  rows = [{ name: "Last 100 Rows", value: "100" }, { name: "Last 500 Rows", value: "500" }, { name: "Last 750 Rows", value: "750" }, { name: "Last 1000 Rows", value: "1000" }, { name: "Last 5000 Rows", value: "5000" }, { name: "All Rows", value: "all" }];

  selectedRows = this.rows[0].value;
  timeIntervals = timePeriods;
  selectedItem = null;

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
  devices = [];
  customers = [];
  selectedCustomerID = '';
  selectedCustomer = null;
  selectedCustomerName = '';
  selectedDevice: any;
  selectedDeviceName: any;
  customerName = '';

  pciDataTime = [];
  pciDataSeries = [];
  pcialerts = [];
  pcialertsCountData = [];
  pcialertCountInstance: any;
  pcialertNumbers: any;
  pcialertEvolLegend = [];

  gdprDataTime = [];
  gdprDataSeries = [];
  gdpralerts = [];
  gdpralertsCountData = [];
  gdpralertCountInstance: any;
  gdpralertNumbers: any;
  gdpralertEvolLegend = [];

  gpgDataTime = [];
  gpgDataSeries = [];
  gpgalerts = [];
  gpgalertsCountData = [];
  gpgalertCountInstance: any;
  gpgalertNumbers: any;
  gpgalertEvolLegend = [];

  nistDataTime = [];
  nistDataSeries = [];
  nistalerts = [];
  nistalertsCountData = [];
  nistalertsTimeStamp = [];
  nistalertCountInstance: any;
  nistalertNumbers: any;
  nistalertEvolLegend = [];

  hipaDataTime = [];
  hipaDataSeries = [];
  hipaalerts = [];
  hipaalertsCountData = [];
  hipaalertCountInstance: any;
  hipaalertNumbers: any;
  hipaalertEvolLegend = [];


  tscDataTime = [];
  tscDataSeries = [];
  tscalerts = [];
  tscalertsCountData = [];
  tscalertCountInstance: any;
  tscalertNumbers: any;
  tscalertEvolLegend = [];

  topMitreOption: any;
  alertTopMitreInstance: any;
  alertsTopMitreTactics = [];
  alertsTopMitreData = [];
  highlightedTopMitre = {};

  baseOptions = { //bar chart
    color: this.colorPalette, 
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: true,
      orient: 'horizontal',
      type: 'scroll',
      padding: [
        5,  // up
        5, // right
        5,  // down
        250, // left
      ]
    },
    grid: {
      left: '3%',
      right: '15%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      name: 'Date Hr',
      axisTick: false,
      nameLocation: 'middle',
      nameGap: 18,
      axisLabel: {
        fontSize: 10,
      },
      data: this.pciDataTime,
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}',
        fontSize: 10,
      },
      name: 'Alerts',
      nameLocation: 'middle',
      nameGap: 40
    },
    series: [{
      name: 'PCI Compliances',
      type: 'bar',
    }]
  };


  baseOptions1 = { //bar chart
    color: this.colorPalette4,
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: true,
      orient: 'vertical',
      type: 'scroll',
      right: 1
      // padding:[
      //   5,  // up
      //   5, // right
      //   5,  // down
      //   250, // left
      // ]
    },
    grid: {
      left: '3%',
      right: '15%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      name: 'Date Hr',
      axisTick: false,
      nameLocation: 'middle',
      nameGap: 18,
      axisLabel: {
        fontSize: 10,
      },
      data: this.gdprDataTime,
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}',
        fontSize: 10,
      },
      name: 'Alerts',
      nameLocation: 'middle',
      nameGap: 40
    },
    series: [{
      name: 'GDPR Compliances',
      type: 'bar',
    }]
  };

  baseOptions2 = { //bar chart
    color: this.colorPalette3, 
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: true,
      orient: 'vertical',
      type: 'scroll',
      right: 1
      // padding:[
      //   5,  // up
      //   5, // right
      //   5,  // down
      //   250, // left
      // ]
    },
    grid: {
      left: '3%',
      right: '15%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      name: 'Date Hr',
      axisTick: false,
      nameLocation: 'middle',
      nameGap: 18,
      axisLabel: {
        fontSize: 10,
      },
      data: this.nistDataTime,
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}',
        fontSize: 10,
      },
      name: 'Alerts',
      nameLocation: 'middle',
      nameGap: 40
    },
    series: [{
      name: 'NIST Compliances',
      type: 'bar',
    }]
  };

  baseOptions3 = { //bar chart
    color: this.colorPalette5,  
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: true,
      orient: 'vertical',
      type: 'scroll',
      right: 1
      // padding:[
      //   5,  // up
      //   5, // right
      //   5,  // down
      //   250, // left
      // ]
    },
    grid: {
      left: '3%',
      right: '15%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      name: 'Date Hr',
      axisTick: false,
      nameLocation: 'middle',
      nameGap: 18,
      axisLabel: {
        fontSize: 10,
      },
      data: this.hipaDataTime,
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}',
        fontSize: 10,
      },
      name: 'Alerts',
      nameLocation: 'middle',
      nameGap: 40
    },
    series: [{
      name: 'HIPAA Compliances',
      type: 'bar',
    }]
  };

  baseOptions4 = { //bar chart
    color: this.colorPalette2, 
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: true,
      orient: 'vertical',
      type: 'scroll',
      right: 1
      // padding:[
      //   5,  // up
      //   5, // right
      //   5,  // down
      //   250, // left
      // ]
    },
    grid: {
      left: '3%',
      right: '15%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      name: 'Date Hr',
      axisTick: false,
      nameLocation: 'middle',
      nameGap: 18,
      axisLabel: {
        fontSize: 10,
      },
      data: this.tscDataTime,
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}',
        fontSize: 10,
      },
      name: 'Alerts',
      nameLocation: 'middle',
      nameGap: 40
    },
    series: [{
      name: 'TSC Compliances',
      type: 'bar',
    }]
  };

  baseOptions5 = { //bar chart
    color: this.colorPalette6, 
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: true,
      orient: 'horizontal',
      type: 'scroll',
      padding: [
        5,  // up
        5, // right
        5,  // down
        250, // left
      ]
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      name: 'Date Hr',
      axisTick: false,
      nameLocation: 'middle',
      nameGap: 18,
      axisLabel: {
        fontSize: 10,
      },
      data: this.gpgDataTime,
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}',
        fontSize: 10,
      },
      name: 'Alerts',
      nameLocation: 'middle',
      nameGap: 40
    },
    series: [{
      name: 'GPG 13 Compliances',
      type: 'bar',
    }]
  };

  baseOptions6 = { //pie charts
    color: this.colorPalette,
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
      radius: '60%',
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

  pcioptions = this.baseOptions;
  gdproptions = this.baseOptions1;
  nistoptions = this.baseOptions2;
  hipaoptions = this.baseOptions3;
  tscoptions = this.baseOptions4;
  gpgoptions = this.baseOptions5
  mitreoptions = this.baseOptions6;

  selectedLevels = {
    critical: false,
    high: false,
    medium: false,
    low: false
  };
  severityRanges = {
    low: [0, 4],
    medium: [5, 8],
    high: [9, 12],
    critical: [13, 16]
  };
  severityClause = null

  constructor(private route: ActivatedRoute,private alertService: AlertsService, private router: Router, private local: LocalS, private siemalertservice: SiemComplianceReportsService, private themeService: NbThemeService, public datepipe: DatePipe, private toastrService: NbToastrService, private modalService: NgbModal, private analyticsService: AnalyticsService) {
    this.source = new LocalDataSource();
    this.getTheme();
    this.selectedCustomer = LocalS.getCID();
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }

  getTheme() {
    this.theme = LocalS.getCurrentTheme();
    return this.theme;
  }

  ngOnInit(): void {
    this.getTimePeriod()
  }

  ngAfterViewInit() {
    this.getDevices();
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

      if (typeof this.pcialertCountInstance != 'undefined') {
        this.pcialertCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.pcialertCountInstance.setOption(this.themeOption); }, 1000);
      }if (typeof this.gdpralertCountInstance != 'undefined') {
        this.gdpralertCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.gdpralertCountInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.nistalertCountInstance != 'undefined') {
        this.nistalertCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.nistalertCountInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.hipaalertCountInstance != 'undefined') {
        this.hipaalertCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.hipaalertCountInstance.setOption(this.themeOption); }, 1000);
      }
      
      if (typeof this.tscalertCountInstance != 'undefined') {
        this.tscalertCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.tscalertCountInstance.setOption(this.themeOption); }, 1000);
      }
      
      if (typeof this.gpgalertCountInstance != 'undefined') {
        this.gpgalertCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.gpgalertCountInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.alertTopMitreInstance != 'undefined') {
        this.alertTopMitreInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.alertTopMitreInstance.setOption(this.themeOption2); }, 1000);
      }
    });
  }

  getTimePeriod() {
    this.analyticsService.getTimePeriod().subscribe((data) => {
      console.log(data, '199')
      if (data) {
        if (data === 'last_month') {
          this.timeIntervals = timePeriods1;
          this.selectedItem = this.timeIntervals[7].value;

        } else if (data == 'last_3months') {
          this.timeIntervals = timePeriods2
          this.selectedItem = this.timeIntervals[7].value;

        } else if (data == 'last_6months') {
          this.timeIntervals = timePeriods3;
          this.selectedItem = this.timeIntervals[7].value;

        } else {
          this.timeIntervals = timePeriods;
          this.selectedItem = this.timeIntervals[7].value;

        }
      }
    })
  }

  reloadCurrentPage(): void {
    window.location.reload();
  }

  onPCIComplianceChartInit(e: any) {
    this.tscalertCountInstance = e;
  }

  onGDPRComplianceChartInit(e: any) {
    this.hipaalertCountInstance = e;
  }

  onNISTComplianceChartInit(e: any) {
    this.nistalertCountInstance = e;
  }

  onHIPAComplianceChartInit(e: any) {
    this.pcialertCountInstance = e;
  }

  onTSCComplianceChartInit(e: any) {
    this.gdpralertCountInstance = e;
  }

  onGPGComplianceChartInit(e: any) {
    this.gpgalertCountInstance = e;
  }

  onTopMitreChartInit(e: any) {
    this.alertTopMitreInstance = e;
  }

  getDevices() {
    this.devices = [];
    this.alertService.getAllDevices().subscribe((data: DeviceInfo[]) => {
      console.log(data)
      data.forEach(result => {
        this.devices = [...this.devices, { name: result.device_name, id: result.device_id }]
        
      });
      this.selectedDevice = this.devices[0].id;
      this.selectedDeviceName = this.devices[0].name;
      this.getNISTCountChart();
      this.getHIPACountChart();
      this.getGDPRCountChart();
      this.getAlertNumbersChart();
      this.getTSCCountChart();
      this.getGPGCountChart();
      this.getTopMitrTacticChart();
    });
  }

  getCustomerName() {
    this.analyticsService.getCustomerName().subscribe((data: CustomerName) => {
      if (data) {
        this.customerName = data.name
      } else {
        this.customerName = "No Data";
      }
    });
  }
  
  getAlertNumbersChart() {
    let interval = this.selectedItem
    this.pcialerts = [];
    this.pcialertsCountData = [];
    if (this.pcialertCountInstance) {
      this.pcialertCountInstance.setOption(this.baseOptions, true);
      this.pcialertCountInstance.setOption(this.themeOption);
    }

    let siem_start_time = '';
    let siem_end_time = ''
    if(interval == "custom"){
      siem_start_time = this.start_Time_UTC_Conversion(this.siem_start_time);
      siem_end_time = this.end_Time_UTC_Conversion(this.siem_end_time);
    }

    this.loading = true;
    this.siemalertservice.getPCICountChart(interval, siem_start_time, siem_end_time, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: SiemComplianceData[]) => {
      if (data.length != 0) {

        let tempData = {};
        data.forEach(result => {
          let date = result.date;
          this.pciDataTime.push(result.date);
          try {
            tempData[result.name].push([date, result.count, result.timestamp]);
          } catch {
            tempData[result.name] = [];
            tempData[result.name].push([date, result.count, result.timestamp]);
          }
        });
        let unipciDataTime = Array.from(new Set(this.pciDataTime))
        Object.keys(tempData).forEach(key => {
          this.pcialertEvolLegend.push(key);
          this.pcialertsCountData.push({ name: key, type: 'bar', stack: 'total', label: { show: false }, emphasis: { focus: 'series' }, showSymbol: false, data: tempData[key] });
        });
        this.pcialertNumbers = { legend: { data: this.pcialertEvolLegend }, xAxis: { data: unipciDataTime }, series: this.pcialertsCountData };
      } else {
        this.pcialerts.push("No Data");
        this.pcialertsCountData.push({ name: "No Data", value: 0 });
        this.pcialertNumbers = { xAxis: { data: this.pcialerts }, series: [{ data: this.pcialertsCountData }] };
      }
      this.loading = false;
    });
  }

  getGDPRCountChart() {
    let interval = this.selectedItem
    this.gdpralerts = [];
    this.gdpralertsCountData = [];
    if (this.gdpralertCountInstance) {
      this.gdpralertCountInstance.setOption(this.baseOptions1, true);
      this.gdpralertCountInstance.setOption(this.themeOption);
    }

    let siem_start_time = '';
    let siem_end_time = ''
    if(interval == "custom"){
      siem_start_time = this.start_Time_UTC_Conversion(this.siem_start_time);
      siem_end_time = this.end_Time_UTC_Conversion(this.siem_end_time);
    }

    this.loading = true;
    this.siemalertservice.getGDPRCountChart(interval, siem_start_time, siem_end_time, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: SiemComplianceData[]) => {
      if (data.length != 0) {

        let tempData = {};
        data.forEach(result => {
          let date = result.gdpr_date;
          this.gdprDataTime.push(result.gdpr_date);
          try {
            tempData[result.gdpr_name].push([date, result.gdpr_count, result.timestamp]);
          } catch {
            tempData[result.gdpr_name] = [];
            tempData[result.gdpr_name].push([date, result.gdpr_count, result.timestamp]);
          }
        });
        let unigdprDataTime = Array.from(new Set(this.gdprDataTime))
        Object.keys(tempData).forEach(key => {
          this.gdpralertEvolLegend.push(key);
          this.gdpralertsCountData.push({ name: key, type: 'bar', stack: 'total', label: { show: false }, emphasis: { focus: 'series' }, showSymbol: false, data: tempData[key] });
        });
        this.gdpralertNumbers = { xAxis: { data: unigdprDataTime }, series: this.gdpralertsCountData };
      } else {
        this.gdpralerts.push("No Data");
        this.gdpralertsCountData.push({ name: "No Data", value: 0 });
        this.gdpralertNumbers = { xAxis: { data: this.gdpralerts }, series: [{ data: this.gdpralertsCountData }] };
      }
      this.loading = false;
    });
  }

  getNISTCountChart() {
    let interval = this.selectedItem
    this.nistalerts = [];
    this.nistalertsCountData = [];
    if (this.nistalertCountInstance) {
      this.nistalertCountInstance.setOption(this.baseOptions2, true);
      this.nistalertCountInstance.setOption(this.themeOption);
    }

    let siem_start_time = '';
    let siem_end_time = ''
    if(interval == "custom"){
      siem_start_time = this.start_Time_UTC_Conversion(this.siem_start_time);
      siem_end_time = this.end_Time_UTC_Conversion(this.siem_end_time);
    }

    this.loading = true;
    this.siemalertservice.getNISTCountChart(interval, siem_start_time, siem_end_time, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: SiemComplianceData[]) => {
      if (data.length != 0) {

        let tempData = {};
        data.forEach(result => {
          let date = result.nist_date;
          this.nistDataTime.push(result.nist_date);
          try {
            tempData[result.nist_name].push([date, result.nist_count, result.timestamp]);
          } catch {
            tempData[result.nist_name] = [];
            tempData[result.nist_name].push([date, result.nist_count, result.timestamp]);
          }
        });
        console.log(this.nistDataTime);
        let uninistDataTime = Array.from(new Set(this.nistDataTime))
        Object.keys(tempData).forEach(key => {
          this.nistalertEvolLegend.push(key);
          this.nistalertsCountData.push({ name: key, type: 'bar', stack: 'total', label: { show: false }, emphasis: { focus: 'series' }, showSymbol: false, data: tempData[key] });
        });
        this.nistalertNumbers = { xAxis: { data: uninistDataTime }, series: this.nistalertsCountData };
      } else {
        this.nistalerts.push("No Data");
        this.nistalertsCountData.push({ name: "No Data", value: 0 });
        this.nistalertNumbers = { xAxis: { data: this.nistalerts }, series: [{ data: this.nistalertsCountData }] };
      }
      this.loading = false;
    });
  }

  getHIPACountChart() {
    let interval = this.selectedItem
    this.hipaalerts = [];
    this.hipaalertsCountData = [];

    if (this.hipaalertCountInstance) {
      this.hipaalertCountInstance.setOption(this.baseOptions2, true);
      this.hipaalertCountInstance.setOption(this.themeOption);
    }

    let siem_start_time = '';
    let siem_end_time = ''
    if(interval == "custom"){
      siem_start_time = this.start_Time_UTC_Conversion(this.siem_start_time);
      siem_end_time = this.end_Time_UTC_Conversion(this.siem_end_time);
    }

    this.loading = true;
    this.siemalertservice.getHIPAACountChart(interval, siem_start_time, siem_end_time, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: SiemComplianceData[]) => {
      if (data.length != 0) {

        let tempData = {};
        data.forEach(result => {
          let date = result.hipa_date;
          this.hipaDataTime.push(result.hipa_date);
          try {
            tempData[result.hipa_name].push([date, result.hipa_count, result.timestamp]);
          } catch {
            tempData[result.hipa_name] = [];
            tempData[result.hipa_name].push([date, result.hipa_count, result.timestamp]);
          }
        });
        console.log(this.hipaDataTime);
        let unihipaDataTime = Array.from(new Set(this.hipaDataTime))
        Object.keys(tempData).forEach(key => {
          this.hipaalertEvolLegend.push(key);
          this.hipaalertsCountData.push({ name: key, type: 'bar', stack: 'total', label: { show: false }, emphasis: { focus: 'series' }, showSymbol: false, data: tempData[key] });
        });
        this.hipaalertNumbers = { xAxis: { data: unihipaDataTime }, series: this.hipaalertsCountData };
      } else {
        this.hipaalerts.push("No Data");
        this.hipaalertsCountData.push({ name: "No Data", value: 0 });
        this.hipaalertNumbers = { xAxis: { data: this.hipaalerts }, series: [{ data: this.hipaalertsCountData }] };
      }
      this.loading = false;
    });
  }

  getTSCCountChart() {
    let interval = this.selectedItem
    this.tscalerts = [];
    this.tscalertsCountData = [];
    if (this.tscalertCountInstance) {
      this.tscalertCountInstance.setOption(this.baseOptions2, true);
      this.tscalertCountInstance.setOption(this.themeOption);
    }

    let siem_start_time = '';
    let siem_end_time = ''
    if(interval == "custom"){
      siem_start_time = this.start_Time_UTC_Conversion(this.siem_start_time);
      siem_end_time = this.end_Time_UTC_Conversion(this.siem_end_time);
    }

    this.loading = true;
    this.siemalertservice.getTSCCountChart(interval, siem_start_time, siem_end_time, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: SiemComplianceData[]) => {
      if (data.length != 0) {

        let tempData = {};
        data.forEach(result => {
          let date = result.tsc_date;
          this.tscDataTime.push(result.tsc_date);
          try {
            tempData[result.tsc_name].push([date, result.tsc_count, result.timestamp]);
          } catch {
            tempData[result.tsc_name] = [];
            tempData[result.tsc_name].push([date, result.tsc_count, result.timestamp]);
          }
        });
        let unitscDataTime = Array.from(new Set(this.tscDataTime))
        Object.keys(tempData).forEach(key => {
          this.tscalertEvolLegend.push(key);
          this.tscalertsCountData.push({ name: key, type: 'bar', stack: 'total', label: { show: false }, emphasis: { focus: 'series' }, showSymbol: false, data: tempData[key] });
        });
        this.tscalertNumbers = { xAxis: { data: unitscDataTime }, series: this.tscalertsCountData };
      } else {
        this.tscalerts.push("No Data");
        this.tscalertsCountData.push({ name: "No Data", value: 0 });
        this.tscalertNumbers = { xAxis: { data: this.tscalerts }, series: [{ data: this.tscalertsCountData }] };
      }
      this.loading = false;
    });
  }

  getGPGCountChart() {
    let interval = this.selectedItem
    this.gpgalerts = [];
    this.gpgalertsCountData = [];
    if (this.gpgalertCountInstance) {
      this.gpgalertCountInstance.setOption(this.baseOptions1, true);
      this.gpgalertCountInstance.setOption(this.themeOption);
    }

    let siem_start_time = '';
    let siem_end_time = ''
    if(interval == "custom"){
      siem_start_time = this.start_Time_UTC_Conversion(this.siem_start_time);
      siem_end_time = this.end_Time_UTC_Conversion(this.siem_end_time);
    }

    this.loading = true;
    this.siemalertservice.getGPGCountChart(interval, siem_start_time, siem_end_time, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: SiemComplianceData[]) => {
      if (data.length != 0) {

        let tempData = {};
        data.forEach(result => {
          let date = result.gpg_date;
          this.gpgDataTime.push(result.gpg_date);
          try {
            tempData[result.gpg_name].push([date, result.gpg_count, result.timestamp]);
          } catch {
            tempData[result.gpg_name] = [];
            tempData[result.gpg_name].push([date, result.gpg_count, result.timestamp]);
          }
        });
        let unigpgDataTime = Array.from(new Set(this.gpgDataTime))
        Object.keys(tempData).forEach(key => {
          this.gpgalertEvolLegend.push(key);
          this.gpgalertsCountData.push({ name: key, type: 'bar', stack: 'total', label: { show: false }, emphasis: { focus: 'series' }, showSymbol: false, data: tempData[key] });
        });
        this.gpgalertNumbers = { xAxis: { data: unigpgDataTime }, series: this.gpgalertsCountData };
      } else {
        this.gpgalerts.push("No Data");
        this.gpgalertsCountData.push({ name: "No Data", value: 0 });
        this.gpgalertNumbers = { xAxis: { data: this.gpgalerts }, series: [{ data: this.gpgalertsCountData }] };
      }
      this.loading = false;
    });
  }

  getTopMitrTacticChart() {
    console.log('ygudhechuie')
    let interval = this.selectedItem
    this.alertsTopMitreTactics = [];
    this.alertsTopMitreData = [];
    if (this.alertTopMitreInstance) {
      this.alertTopMitreInstance.setOption(this.baseOptions6, true);
      this.alertTopMitreInstance.setOption(this.themeOption2);
    }

    let siem_start_time = '';
    let siem_end_time = ''
    if(interval == "custom"){
      siem_start_time = this.start_Time_UTC_Conversion(this.siem_start_time);
      siem_end_time = this.end_Time_UTC_Conversion(this.siem_end_time);
    }

    this.loading3 = true;
    this.siemalertservice.getTopMitreTactics(interval, siem_start_time, siem_end_time, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: TopMitreTacticData[]) => {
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

  onPieSliceSelect2(event) {
    if (event) {
      let details = event.data.name;
      let timePeriod = this.selectedItem
      let data = false;
      this.siemalertservice.getMitreDetails(details, timePeriod, this.siem_start_time, this.siem_end_time, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: SiemAlertsData[]) => {
        const activeModal = this.modalService.open(TopMitreTacticsDetailsComponent, { size: 'xl', backdrop: 'static' });
        activeModal.componentInstance.details = data;
        activeModal.componentInstance.agentName = details;
      });
    }

  }

  getNISTAlertCountDetails(event) {
    const timestamp = event.data[2];
    this.siemalertservice.getNISTAlertDetailsChart(timestamp, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: SiemComplianceAlertData[]) => {
      console.log(data, 'data');
      const activeModal = this.modalService.open(SiemComplianceAlertDetailsComponent, { size: 'xl', backdrop: 'static' });
      const initials = {
        "name": 'nist_name',
        "header": "NIST",
        "device": this.selectedDeviceName,
        "interval": timestamp,
        "customer": this.selectedCustomerName
      }
      activeModal.componentInstance.initials = initials;
      activeModal.componentInstance.alertDetails = data;
    });
  }

  getHIPAAlertCountDetails(event) {
    const timestamp = event.data[2];
    this.siemalertservice.getHIPAAlertDetailsChart(timestamp, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: SiemComplianceAlertData[]) => {
      console.log(data, 'data');
      const activeModal = this.modalService.open(SiemComplianceAlertDetailsComponent, { size: 'xl', backdrop: 'static' });
      const initials = {
        "name": 'hipa_name',
        "header": "HIPAA",
        "device": this.selectedDeviceName,
        "interval": timestamp,
        "customer": this.selectedCustomerName
      }
      activeModal.componentInstance.initials = initials;
      activeModal.componentInstance.alertDetails = data;

    });
  }

  getGDPRAlertCountDetails(event) {
    const timestamp = event.data[2];
    this.siemalertservice.getGDPRAlertDetailsChart(timestamp, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: SiemComplianceAlertData[]) => {
      console.log(data, 'data');
      const activeModal = this.modalService.open(SiemComplianceAlertDetailsComponent, { size: 'xl', backdrop: 'static' });
      const initials = {
        "name": 'gdpr_name',
        "header": "GDPR",
        "device": this.selectedDeviceName,
        "interval": timestamp,
        "customer": this.selectedCustomerName
      }
      activeModal.componentInstance.initials = initials;
      activeModal.componentInstance.alertDetails = data;

    });
  }

  getPCIAlertCountDetails(event) {
    const timestamp = event.data[2];
    this.siemalertservice.getPCIAlertDetailsChart(timestamp, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: SiemComplianceAlertData[]) => {
      console.log(data, 'data');
      const activeModal = this.modalService.open(SiemComplianceAlertDetailsComponent, { size: 'xl', backdrop: 'static' });
      const initials = {
        "name": 'pci_name',
        "header": "PCI",
        "device": this.selectedDeviceName,
        "interval": timestamp,
        "customer": this.selectedCustomerName
      }
      activeModal.componentInstance.initials = initials;
      activeModal.componentInstance.alertDetails = data;

    });
  }

  getTSCAlertCountDetails(event) {
    const timestamp = event.data[2];
    this.siemalertservice.getTSCAlertDetailsChart(timestamp, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: SiemComplianceAlertData[]) => {
      console.log(data, 'data');
      const activeModal = this.modalService.open(SiemComplianceAlertDetailsComponent, { size: 'xl', backdrop: 'static' });
      const initials = {
        "name": 'tsc_name',
        "header": "TSC",
        "device": this.selectedDeviceName,
        "interval": timestamp,
        "customer": this.selectedCustomerName
      }
      activeModal.componentInstance.initials = initials;
      activeModal.componentInstance.alertDetails = data;

    });
  }

  getGPGAlertCountDetails(event) {
    const timestamp = event.data[2];
    this.siemalertservice.getGPGAlertDetailsChart(timestamp, this.selectedCustomer, this.selectedDevice, this.severityClause).subscribe((data: SiemComplianceAlertData[]) => {
      console.log(data, 'data');
      const activeModal = this.modalService.open(SiemComplianceAlertDetailsComponent, { size: 'xl', backdrop: 'static' });
      const initials = {
        "name": 'gpg_name',
        "header": "GPG",
        "device": this.selectedDeviceName,
        "interval": timestamp,
        "customer": this.selectedCustomerName
      }
      activeModal.componentInstance.initials = initials;
      activeModal.componentInstance.alertDetails = data;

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
  
  updateSelectedTime(interval) {
    this.selectedItem = interval;
    if (this.selectedItem != "custom") {
      this.getNISTCountChart()
      this.getHIPACountChart()
      this.getGDPRCountChart()
      this.getAlertNumbersChart()
      this.getTSCCountChart()
      this.getGPGCountChart()
      this.getTopMitrTacticChart();
    }
  }

  siemCustomData() {
    this.getNISTCountChart();
    this.getHIPACountChart();
    this.getGDPRCountChart();
    this.getAlertNumbersChart();
    this.getTSCCountChart();
    this.getGPGCountChart();
    this.getTopMitrTacticChart();
  }

  onDeviceChange(event){ 
    this.selectedDevice = event.id;
    this.selectedDeviceName = event.name;
    this.getNISTCountChart();
    this.getHIPACountChart();
    this.getGDPRCountChart();
    this.getAlertNumbersChart();
    this.getTSCCountChart();
    this.getGPGCountChart();
    this.getTopMitrTacticChart();
  }

  filterAlerts() {
    const activeLevels = Object.keys(this.selectedLevels).filter(level=>this.selectedLevels[level])
    this.fetchAlerts(activeLevels, this.severityRanges);
    this.getNISTCountChart()
    this.getHIPACountChart()
    this.getGDPRCountChart()
    this.getAlertNumbersChart()
    this.getTSCCountChart()
    this.getGPGCountChart()
    this.getTopMitrTacticChart()
    
  }

  fetchAlerts(activeLevels, severityRanges = {}) {
    if (activeLevels.length > 0) {
      const conditions = activeLevels.map(level => {
        const [min, max] = severityRanges[level];
        return `(siem_alert_rule->>'level')::int BETWEEN ${min} AND  ${max}`;
      });
      this.severityClause = 'AND (' + conditions.join(' OR ') + ')';
    }else{
      this.severityClause = null;
    }
    return this.severityClause;
  }
}



