import { Component, OnInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../../analytics/analytics.service';
import { NbThemeService } from '@nebular/theme';
import { interval } from 'rxjs';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../../analytics/deviceTimePeriods';
import { TrafficStats } from './trafficStats';
import { WebsiteStats } from './websiteStats';
import { RequestCountStats } from './requestCountStats';
import { OverviewUsageStats } from './overviewUsageStats';
import { CategoryStats } from './categoryStats';
import { UserDataUsage } from './userDataUsage';
import { SourcesStats } from './sourcesStats';
import { LocalS } from 'app/auth/utils/Locstorage';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { RequestsDataComponent } from './requestsData/requestsData.component';
import { formatDate } from '@angular/common';
import { CustomerName } from 'app/pages/details-pages/customerData';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
const htmlToPdfmake = require("html-to-pdfmake");
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
@Component({
  selector: 'dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  providers:[LocalS]
})
export class DashboardComponent implements OnInit, OnDestroy {
  colorPalette = ['#32C5E9', '#fd7b5f'];
  colorPalette2 = ['#E690D1', '#9d96f5'];
  colorPalette3 = ['#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#92f2bc', '#FFDB5C', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF'];
  colorPalette4 = ['#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#92f2bc', '#FFDB5C', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5'];

  selectedDevice = "";
    theme = ''
customerName : any;
  timeIntervals = timePeriods;
  selectedItem = this.timeIntervals[0].value;
  selectedItem2 = this.timeIntervals[0].value;
  selectedItem3 = this.timeIntervals[0].value;
  selectedItem4 = this.timeIntervals[0].value;
  selectedItem5 = this.timeIntervals[0].value;
  selectedItem6 = this.timeIntervals[0].value;
  selectedItem7 = this.timeIntervals[0].value;
  timeFormat:any
  time:any
  sub: any;
  themeSub: any;
  refresh: any;

  trafficInstance: any;
  trafficOption: any;
  trafficAllowedData = [];
  trafficBlockedData = [];

  websiteInstance: any;
  websiteOption: any;
  websites = [];
  websiteData = [];
  highlightedWebsites = {};

  userUsageInstance: any;
  userUsageOption: any;
  users = [];
  downloadData = [];
  uploadData = [];

  categoriesInstance: any;
  categoriesOption: any;
  categories = [];
  categoriesData = [];
  highlightedCategories = {};

  sources = [];

  allowedInstance: any;
  allowedOption: any;
  allowed = [];
  allowedData = [];

  blockedInstance: any;
  blockedOption: any;
  blocked = [];
  blockedData = [];

  // Instance: any;
  // Option: any;
  // insert = [];
  // Data = [];

  requestsTotal = 0;
  requestsAllowed = 0;
  requestsBlocked = 0;
  requestsAllowedPercent = "0.00";
  requestsBlockedPercent = "0.00";
  usageDownload = "0.00";
  usageUpload = "0.00";
  usageDownloadPercent = "0.00";
  usageUploadPercent = "0.00";

  requestsAllowedLive = 0;
  requestsBlockedLive = 0;
  requestsAllowedPercentLive = "0.00";
  requestsBlockedPercentLive = "0.00";
  usageDownloadLive = "0.00";
  usageUploadLive = "0.00";
  usageDownloadPercentLive = "0.00";
  usageUploadPercentLive = "0.00";

  themeOption: any;
  themeOption2: any;
  isDark = false;

  loading = false;
  loading1 = false;
  loading2 = false;
  loading3 = false;
  loading4 = false;
  loading5 = false;
  loading6 = false;
  loading7 = false;
  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  baseOptions = { // line chart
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
      data: ['Allowed Requests', 'Blocked Requests'],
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
          name: "download",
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
      name: "Requests",
      nameLocation: "center",
      nameGap: 30,
    }],
    series: [
      {
        name: 'Allowed Requests',
        type: 'line',
        data: this.trafficAllowedData,
      },
      {
        name: 'Blocked Requests',
        type: 'line',
        data: this.trafficBlockedData,
      },
    ],
  };

  baseOptions2 = { //MB bar chart
    color: this.colorPalette2,
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        var result = params[0].axisValueLabel + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value + "MB</br>";
        });
        return result;
      },
      axisPointer: {
        type: 'shadow'
      }
    },
    toolbox: {
      left: "left",
      top: "bottom",
      itemSize: 12,
      feature: {
        saveAsImage: {
          name: "download",
          title: "Save as Image",
          pixelRatio: 2
        },
      },
    },
    grid: {
      left: '3%',
      right: '3%',
      top: '25',
      bottom: '50',
      containLabel: true,
    },
    xAxis: {
      axisTick: false,
      axisLabel: {
        formatter: '{value}MB'
      }
    },
    yAxis: {
      // axisLabel: {
      //   formatter: '{value}MB'
      // }
      data: this.users,
    },
    series: [{
      name: '',
      type: 'bar',
      data: this.downloadData,

    }]
  };

  baseOptions3 = { //pie chart
    color: this.colorPalette3,
    tooltip: {
      trigger: 'item',
      formatter: function (params) {
        var result = params[0].axisValueLabel + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value + "MB</br>";
        });
        return result;
      },
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      right: 1,
      top: 1,
      bottom: 1,
      data: this.categories,
      selected: this.highlightedCategories
    },
    toolbox: {
      left: "right",
      top: "bottom",
      itemSize: 12,
      feature: {
        saveAsImage: {
          name: "download",
          title: "Save as Image",
          pixelRatio: 2
        },
      },
    },
    grid: {
      left: '3%',
      right: '3%',
      top: '25',
      bottom: '50',
      containLabel: true,
    },
    series: [{
      name: 'Applications',
      type: 'pie',
      radius: '60%',
      center: ['40%', '50%'],
      startAngle: 180,
      clockwise: false,
      data: this.categoriesData,
      tooltip: {
        formatter: '{b}: {c}MB ({d}%)'
      },
      labelLine: {
        show: true,
        length: 10,
        length2: 10,
      },
      itemStyle: {
        emphasis: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        },
      },
    }],
  };

  baseOptions4 = { //Hits bar chart
    color: this.colorPalette,
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        var result = params[0].axisValueLabel + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value + " Requests</br>";
        });
        return result;
      },
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: false,
    },
    toolbox: {
      left: "left",
      top: "bottom",
      itemSize: 12,
      feature: {
        saveAsImage: {
          name: "download",
          title: "Save as Image",
          pixelRatio: 2
        },
      },
    },
    grid: {
      left: '3%',
      right: '3%',
      top: '25',
      bottom: '50',
      containLabel: true,
    },
    xAxis: {
      axisTick: false,
      name: "Requests",
      nameLocation: "center",
      nameGap: 20,
    },
    yAxis: {
      // axisLabel: {
      //   formatter: '{value}MB'
      // }
      data: this.allowed,
    },
    series: [{
      name: '',
      type: 'bar',
      data: this.allowedData,
      animationDelay: function (idx) {
        return idx * 10;
      }
    }]
  };

  options = this.baseOptions;

  options2 = this.baseOptions2;

  options3 = this.baseOptions3;

  options4 = this.baseOptions4;

  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService,private local:LocalS, private modalService: NgbModal) { 
    this.getTheme();
  }
getTheme() {
    this.theme = LocalS.getCurrentTheme();
    return this.theme;
  }
    getCustomerName() {
    this.analyticsService.getCustomerName().subscribe((data: CustomerName) => {
      console.log(data)
      if (data) {
        this.customerName = data.name
      } else {
        this.customerName = "No Data";
      }
    });
  }

  ngOnInit() {
    this.getTimePeriod()
    this.timeFormat = LocalS.getCurrentTime();
      this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
          if (value != null) {
            this.reloadCurrentPage()
          }
        })
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.selectedDevice = value;
        this.getTrafficRequests(this.selectedItem);
        this.getCustomerName();
        this.getRequestsOverview();
        this.getUsageOverview();
        this.getCategories(this.selectedItem2);
        this.getUserUsage(this.selectedItem3);
        this.getTopWebsites(this.selectedItem4);
        this.getTopLocalSource(this.selectedItem5);
        this.getAllowedUsers(this.selectedItem6);
        this.getBlockedUsers(this.selectedItem7);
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

      this.themeOption2 = { // pie chart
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

      if (typeof this.trafficInstance != 'undefined') {
        this.trafficInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.trafficInstance.setOption(this.themeOption); }, 1500);
      }
      if (typeof this.categoriesInstance != 'undefined') {
        this.categoriesInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.categoriesInstance.setOption(this.themeOption2); }, 1500);
      }
      if (typeof this.userUsageInstance != 'undefined') {
        this.userUsageInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.userUsageInstance.setOption(this.themeOption); }, 1500);
      }
      if (typeof this.websiteInstance != 'undefined') {
        this.websiteInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.websiteInstance.setOption(this.themeOption2); }, 1500);
      }
      if (typeof this.allowedInstance != 'undefined') {
        this.allowedInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.allowedInstance.setOption(this.themeOption); }, 1500);
      }
      if (typeof this.blockedInstance != 'undefined') {
        this.blockedInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.blockedInstance.setOption(this.themeOption); }, 1500);
      }
    });

    this.refresh = interval(60000).subscribe(x => {
      this.getRequestsOverview();
      this.getUsageOverview();
    });
  }

  getTimePeriod(){
    this.analyticsService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
       this.selectedItem = this.timeIntervals[0].value;
       this.selectedItem2 = this.timeIntervals[0].value;
       this.selectedItem3= this.timeIntervals[0].value;
       this.selectedItem4 = this.timeIntervals[0].value;
       this.selectedItem5 = this.timeIntervals[0].value;
       this.selectedItem6 = this.timeIntervals[0].value;
       this.selectedItem7 = this.timeIntervals[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedItem = this.timeIntervals[0].value;
       this.selectedItem2 = this.timeIntervals[0].value;
       this.selectedItem3= this.timeIntervals[0].value;
       this.selectedItem4 = this.timeIntervals[0].value;
       this.selectedItem5 = this.timeIntervals[0].value;
       this.selectedItem6 = this.timeIntervals[0].value;
       this.selectedItem7 = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedItem = this.timeIntervals[0].value;
        this.selectedItem2 = this.timeIntervals[0].value;
        this.selectedItem3= this.timeIntervals[0].value;
        this.selectedItem4 = this.timeIntervals[0].value;
        this.selectedItem5 = this.timeIntervals[0].value;
        this.selectedItem6 = this.timeIntervals[0].value;
        this.selectedItem7 = this.timeIntervals[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.selectedItem = this.timeIntervals[0].value;
       this.selectedItem2 = this.timeIntervals[0].value;
       this.selectedItem3= this.timeIntervals[0].value;
       this.selectedItem4 = this.timeIntervals[0].value;
       this.selectedItem5 = this.timeIntervals[0].value;
       this.selectedItem6 = this.timeIntervals[0].value;
       this.selectedItem7 = this.timeIntervals[0].value;
       }
      }
    })
   }


  onTrafficChartInit(e: any) {
    this.trafficInstance = e;
  }
 reloadCurrentPage(){
    window.location.reload()
  }

  onWebsiteChartInit(e: any) {
    this.websiteInstance = e;
  }

  onAllowedChartInit(e: any) {
    this.allowedInstance = e;
  }

  onBlockedChartInit(e: any) {
    this.blockedInstance = e;
  }

  onUserUsageChartInit(e: any) {
    this.userUsageInstance = e;
  }

  onCategoriesChartInit(e: any) {
    this.categoriesInstance = e;
  }

  drillDownCategories(event) {
    console.log(event)
  }

  // onChartInit(e: any) {
  //   this.Instance = e;
  // }

  getRequestsOverview() {
    this.requestsTotal = 0;
    this.requestsAllowed = 0;
    this.requestsBlocked = 0;
    this.requestsAllowedPercent = "0.00";
    this.requestsBlockedPercent = "0.00";
    //this.loading = true;
    this.analyticsService.getWebFilterOverview().subscribe((data: RequestCountStats[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          if (result.allowed == 1) {
            this.requestsAllowed = Number(result.count);
            this.requestsTotal += this.requestsAllowed;
          } else if (result.allowed == 0) {
            this.requestsBlocked = Number(result.count);
            this.requestsTotal += this.requestsBlocked;
          }
        });
      }

      if (this.requestsTotal > 0) {
        this.requestsAllowedPercent = (this.requestsAllowed / this.requestsTotal * 100).toFixed(2);
        this.requestsBlockedPercent = (this.requestsBlocked / this.requestsTotal * 100).toFixed(2);
      }

      this.requestsAllowedLive = this.requestsAllowed;
      this.requestsBlockedLive = this.requestsBlocked;
      this.requestsAllowedPercentLive = this.requestsAllowedPercent;
      this.requestsBlockedPercentLive = this.requestsBlockedPercent;
      //this.loading = false;
    });
  }

  getAllowedRequests() {
    const activeModal = this.modalService.open(RequestsDataComponent, { backdrop: 'static', windowClass: 'myCustomModalClass' });
      activeModal.componentInstance.requestsData = 'allowedRequests';
      activeModal.result.then(res => {
        if (res != false) {
          //this.getData();
        }
      });
  }

  getBlockedRequests() {
    const activeModal = this.modalService.open(RequestsDataComponent, { backdrop: 'static', windowClass: 'myCustomModalClass' });
    activeModal.componentInstance.requestsData = 'blockedRequests';
    activeModal.result.then(res => {
      if (res != false) {
        //this.getData();
      }
    });
  }

  getUsageOverview() {
    this.usageDownload = "0.00";
    this.usageUpload = "0.00";
    this.usageDownloadPercent = "0.00";
    this.usageUploadPercent = "0.00";
    //this.loading = true;
    this.analyticsService.getWebFilterUsageOverview().subscribe((data: OverviewUsageStats[]) => {
      let total = Number(data[0].download) + Number(data[0].upload);
      this.usageDownloadPercent = (Number(data[0].download) / total * 100).toFixed(2);
      this.usageUploadPercent = (Number(data[0].upload) / total * 100).toFixed(2);
      this.usageDownload = (Number(data[0].download) / 1000).toFixed(2);
      this.usageUpload = (Number(data[0].upload) / 1000).toFixed(2);

      this.usageDownloadPercentLive = this.usageDownloadPercent;
      this.usageUploadPercentLive = this.usageUploadPercent;
      this.usageDownloadLive = this.usageDownload;
      this.usageUploadLive = this.usageUpload;
      //this.loading = false;
    });
  }

  getTrafficRequests(interval) {
    this.trafficAllowedData = [];
    this.trafficBlockedData = [];
    if (this.trafficInstance) {
      this.trafficInstance.setOption(this.baseOptions, true);
      this.trafficInstance.setOption(this.themeOption);
    }
    this.loading1 = true;
    this.analyticsService.getWebFilterRequests(interval).subscribe((data: TrafficStats[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          let date2 = this.local.time_format(result.time,this.timeFormat)
          if (result.allowed == 1) {
            this.trafficAllowedData.push([date2, result.count]);
          } else if (result.allowed == 0) {
            this.trafficBlockedData.push([date2, result.count]);
          }
        });

        let sample = "";
        if (this.selectedItem != "1 hours" && this.selectedItem != "3 hours") {
          sample = "max";
        }

        this.trafficOption = { dataZoom: { start: 0, end: 100 }, series: [{ data: this.trafficAllowedData, symbol: 'none', sampling: sample }, { data: this.trafficBlockedData, symbol: 'none', sampling: sample }] };
      } else {
        let date3 = new Date().getTime();
        this.trafficOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
      }
      this.loading1 = false;
    });
  }

  getCategories(interval) {
    this.categories = [];
    this.categoriesData = [];
    this.highlightedCategories = {};
    if (this.categoriesInstance) {
      this.categoriesInstance.setOption(this.baseOptions3, true);
      this.categoriesInstance.setOption(this.themeOption2);
    }
    this.loading2 = true;
    this.analyticsService.getWebFilterCategories(interval, "15").subscribe((data: CategoryStats[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          this.categories.push(result.category);
          this.categoriesData.push({ name: result.category, value: (parseFloat(result.total) / 1000).toFixed(2) });
          this.highlightedCategories[result.category] = true;
        });
        this.categoriesOption = { legend: { data: this.categories, selected: this.highlightedCategories }, series: [{ data: this.categoriesData }] };
      } else {
        this.categories.push("No Data");
        this.categoriesData.push({ name: "No Data", value: 0 });
        this.highlightedCategories["No Data"] = true;
        this.categoriesOption = { legend: { data: this.categories, selected: this.highlightedCategories }, series: [{ data: this.categoriesData }] };
      }
      this.loading2 = false;
    });
  }

  getUserUsage(interval) {
    this.users = [];
    this.downloadData = [];
    this.uploadData = [];
    if (this.userUsageInstance) {
      this.userUsageInstance.setOption(this.baseOptions2, true);
      this.userUsageInstance.setOption(this.themeOption);
    }
    this.loading3 = true;
    this.analyticsService.getWebFilterUserUsage(interval, "10").subscribe((data: UserDataUsage[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          this.users.push(result.username);
          this.downloadData.push((Number(result.download) / 1000).toFixed(2));
          this.uploadData.push((Number(result.upload) / 1000).toFixed(2));
        });
      } else {
        this.users.push("No Data");
        this.downloadData.push({ name: "No Data", value: 0 });
        this.userUsageOption = { yAxis: { data: this.users }, series: [{ data: this.downloadData }] };
      }
      this.userUsageOption = { yAxis: { data: this.users.reverse() }, series: [{ name: 'Download', type: 'bar', data: this.downloadData.reverse(), animationDelay: function (idx) { return idx * 10; } }, { name: 'Upload', type: 'bar', data: this.uploadData.reverse(), animationDelay: function (idx) { return idx * 10; } }] };
      this.loading3 = false;
    });
  }

  getTopWebsites(interval) {
    this.websites = [];
    this.websiteData = [];
    this.highlightedWebsites = {};
    if (this.websiteInstance) {
      this.websiteInstance.setOption(this.baseOptions3, true);
      this.websiteInstance.setOption(this.themeOption2);
    }
    this.loading4 = true;
    this.analyticsService.getWebFilterWebsites(interval).subscribe((data: WebsiteStats[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          this.websites.push(result.url);
          this.websiteData.push({ name: result.url, value: (Number(result.total) / 1000).toFixed(2) });
          this.highlightedWebsites[result.url] = true;
        });
        this.websiteOption = { color: this.colorPalette4, legend: { data: this.websites, selected: this.highlightedWebsites }, series: [{ data: this.websiteData }] };
      } else {
        this.websites.push("No Data");
        this.websiteData.push({ name: "No Data", value: 0 });
        this.highlightedWebsites["No Data"] = true;
        this.websiteOption = { color: this.colorPalette4, legend: { data: this.websites, selected: this.highlightedWebsites }, series: [{ data: this.websiteData }] };
      }
      this.loading4 = false;
    });
  }

  getTopLocalSource(interval) {
    this.sources = [];
    this.loading5 = true;
    this.analyticsService.getWebFilterSources(interval).subscribe((data: SourcesStats[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          let usage = (Number(result.total) / 1000).toFixed(2) + "MB"
          this.sources.push({ username: result.username, local_ip: result.src_ip, usage: usage });
        });
      } else {
        this.sources = [{ username: "No Data", local_ip: "-", usage: "-" }];
      }
      this.loading5 = false;
    });
  }

  getAllowedUsers(interval) {
    this.allowed = [];
    this.allowedData = [];
    if (this.allowedInstance) {
      this.allowedInstance.setOption(this.baseOptions4, true);
      this.allowedInstance.setOption(this.themeOption);
    }
    this.loading6 = true;
    this.analyticsService.getWebFilterAllowedUsers(interval).subscribe((data: RequestCountStats[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          this.allowed.push(result.username);
          this.allowedData.push(Number(result.count));
        });
      } else {
        this.allowed.push("No Data");
        this.allowedData.push({ name: "No Data", value: 0 });
        this.allowedOption = { color: ["#9FE6B8"], yAxis: { data: this.allowed }, series: [{ data: this.allowedData }] };
      }
      this.allowedOption = { color: ["#9FE6B8"], yAxis: { data: this.allowed }, series: [{ name: 'Allowed Requests', type: 'bar', data: this.allowedData }] };
      this.loading6 = false;
    });
  }

  getBlockedUsers(interval) {
    this.blocked = [];
    this.blockedData = [];
    if (this.blockedInstance) {
      this.blockedInstance.setOption(this.baseOptions4, true);
      this.blockedInstance.setOption(this.themeOption);
    }
    this.loading7 = true;
    this.analyticsService.getWebFilterBlockedUsers(interval).subscribe((data: RequestCountStats[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          this.blocked.push(result.username);
          this.blockedData.push(Number(result.count));
        });
      } else {
        this.blocked.push("No Data");
        this.blockedData.push({ name: "No Data", value: 0 });
        this.blockedOption = { color: ["#fb7293"], yAxis: { data: this.blocked }, series: [{ data: this.blockedData }] };
      }
      this.blockedOption = { color: ["#fb7293"], yAxis: { data: this.blocked }, series: [{ name: 'Blocked Requests', type: 'bar', data: this.blockedData }] };
      this.loading7 = false;
    });
  }


   async printChart(ID, interval, report) {
    let name = LocalS.getInstanceName()
    //let ospf = this.selectedTunnel
    let customer = this.customerName
    // let customerName=LocalS.getCustomerName()
    var today = new Date();
    let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
    let printContents, popupWin;
    let id = '#' + ID
    await html2canvas(document.querySelector(`${id}`)).then(canvas => {
      printContents = canvas.toDataURL("image/jpeg", 0.5)
      popupWin = window.open('', '_blank', 'top=0,left=0,height=100%,width=auto');
      popupWin.document.open();
      if (interval != 'custom') {
        popupWin.document.write(`
          <html>
            <head>
              <h1><title>${name + "__" + ID + "__" + today}</title></h1>
              <img src="assets/images/fatpipelogo.png">
              <p>Report Name: ${report}<p>
              <p> Customer Name: ${customer}</p>
              <p> Site Name: ${name}<p>
              <p>Period: Last ${interval}<p>
              <p>Report Generated Date: ${date}<p>
              <style>
              h1{visibility:hidden};
              p{margin:0 auto}
              </style>
            </head>
        <body onload="window.print();window.close()"><div><img src=${printContents}></div></body>
          </html>`
        );
      }
      //  else {
      //   // let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
      //   // let endTime = formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
      //   popupWin.document.write(`
      //    <html>
      //      <head>
      //        <h1><title>${name + "__" + ID + "__" + today}</title></h1>
      //        <img src="assets/images/fatpipelogo.png">
      //        <p>Report Name: ${report}<p>
      //        <p> Customer Name: ${customer}</p>
      //        <p> Site Name: ${name}<p>
      //        <p>Period: ${startTime} - ${endTime}<p>
      //        <p>Report Generated Date: ${date}<p>
      //        <style>
      //        h1{visibility:hidden};
      //        p{margin:0 auto}
      //        </style>
      //      </head>
      //  <body onload="window.print();window.close()"><div><img src=${printContents}></div></body>
      //    </html>`
      //   );
      // }
      popupWin.document.close();
    });
  }

  async pdfChart(ID, interval, report) {
    let name = LocalS.getInstanceName()
    let customer = this.customerName
    let today = new Date();
//  let ospf = this.selectedTunnel
    let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
    let id = '#' + ID
    await html2canvas(document.querySelector(`${id}`)).then(canvas => {
      const contentDataURL = canvas.toDataURL('image/png')
      let pdf = new jsPDF('p', 'mm', 'a4');
      var width = pdf.internal.pageSize.getWidth();
      var height = canvas.height * width / canvas.width;
      var customername = ("Customer Name: " + customer)
      var devicename = ("Site Name: " + name)
      var currentDate = ("Report Generated Date: " + date.toString())
     // var tunnel = ("BGP Tunnel: " + ospf)
      if (interval != 'custom') {
        var period = ("Period: " + 'Last ' + interval)
      }
      // else {
      //   let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
      //   let endTime = formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
      //   var period = ("Period: " + startTime + "-" + endTime)
      // }
      var id = ("Report Name: " + report)
      var img = new Image()
      img.src = 'assets/images/fatpipelogo.png'
      pdf.addImage(img, 'png', 5, 5, 30, 20)
      pdf.text(id, 5, 30);
      pdf.text(customername, 5, 40);
      pdf.text(devicename, 5, 50);
      pdf.text(period, 5, 60);
      pdf.text(currentDate, 5, 70);     
      // pdf.text("Date : " + today)
      pdf.addImage(contentDataURL, 'png', 0, 80, width, height);
      pdf.save(name + "__" + ID + '__' + today + '.pdf')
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
