import { Component, OnInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../../analytics/analytics.service';
import { NbThemeService } from '@nebular/theme';
import { LocalDataSource } from 'ng2-smart-table';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../../analytics/deviceTimePeriods';
import { SourcesStats } from '../dashboard/sourcesStats';
import { UserDataUsage } from '../dashboard/userDataUsage';
import { WebsiteStats } from '../dashboard/websiteStats';
import { TimeSpentStats } from './timeSpentStats';
import { Usernames } from './usernames';
import { LocalS } from 'app/auth/utils/Locstorage';

@Component({
  selector: 'users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
  providers:[LocalS]
})
export class UsersComponent implements OnInit, OnDestroy {
  colorPalette = ['#32C5E9', '#fd7b5f'];
  //colorPalette2 = ['#E690D1', '#9d96f5', '#FFDB5C', '#E062AE', '#fb7293', '#8378EA', '#fd7b5f', '#ff9f7f', '#9FE6B8', '#96BFFF', '#37A2DA', '#67E0E3', '#32C5E9', '#e7bcf3'];
  //colorPalette3 = ['#9d96f5', '#FFDB5C', '#E062AE', '#fb7293', '#8378EA', '#fd7b5f', '#ff9f7f', '#9FE6B8', '#96BFFF', '#37A2DA', '#67E0E3', '#32C5E9', '#e7bcf3', '#E690D1'];
  colorPalette2 = ['#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#92f2bc', '#FFDB5C', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF'];
  rows = [{ name: "Last 100 Sessions", value: "100" }, { name: "Last 500 Sessions", value: "500" }, { name: "Last 750 Sessions", value: "750" },
          { name: "Last 1000 Sessions", value: "1000" }, { name: "Last 5000 Sessions", value: "5000" }, { name: "Last 10000 Sessions", value: "10000" }];
  selectedDevice = "";
  selectedUser: any;
  timeFormat:any;
  time:any
  timeIntervals = timePeriods;
  selectedItem = this.timeIntervals[0].value;
  selectedItem2 = this.timeIntervals[0].value;
  selectedItem3 = this.timeIntervals[0].value;
  selectedItem4 = this.timeIntervals[0].value;
  selectedRows = this.rows[0].value;

  sub: any;
  themeSub: any;

  themeOption: any;
  themeOption2: any;
  isDark = false;

  loading = false;
  loading2 = false;
  loading3 = false;
  loading4 = false;
  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  sitesInstance: any;
  siteOption: any;
  sites = [];
  siteData = [];
  highlightedSites = {};

  userUsageInstance: any;
  userUsageOption: any;
  users = [];
  downloadData = [];
  uploadData = [];

  sources = [];

  usernames: any;
  source: LocalDataSource;
  timeSpentTable = [];

  settings = {
    columns: {
      src_ip: {
        title: 'Source IP',
      },
      url: {
        title: 'URL',
      },
      time_created: {
        title: 'Time Created',
      },
      time_expired: {
        title: 'Time Expired',
      },
      timespent: {
        title: 'Time Spent',
      },
      total_data: {
        title: 'Total Data(MB)',
      },
      category: {
        title: 'Category',
      }
    },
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

  baseOptions = { //MB bar chart
    color: this.colorPalette,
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
        rotate: -45,
      },
      data: this.users,
    },
    yAxis: {
      axisLabel: {
        formatter: '{value}MB'
      }
    },
    series: [{
      name: '',
      type: 'bar',
      data: this.downloadData,

    }]
  };

  baseOptions2 = { //pie chart
    color: this.colorPalette2,
    tooltip: {
      trigger: 'item',
      formatter: function (params) {
        var result = params[0].axisValueLabel + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value + " Requests</br>";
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
      data: this.sites,
      selected: this.highlightedSites,
      // itemHeight: 10,
      // itemWidth: 20,
      // itemGap: 5,
      // textStyle: {
      //   fontSize: 8
      // }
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
      name: '',
      type: 'pie',
      radius: '60%',
      center: ['35%', '50%'],
      startAngle: 180,
      clockwise: false,
      data: this.siteData,
      tooltip: {
        formatter: '{b}: {c} Requests({d}%)'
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

  options = this.baseOptions;

  options2 = this.baseOptions2;

  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService,private local:LocalS) {
    this.source = new LocalDataSource();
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
        this.getUserUsage(this.selectedItem);
        this.getVisitedSites(this.selectedItem2);
        this.getTopHosts(this.selectedItem3);
        this.getExpiredSessionsUsers();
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

      if (typeof this.userUsageInstance != 'undefined') {
        this.userUsageInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.userUsageInstance.setOption(this.themeOption); }, 1500);
      }
      if (typeof this.sitesInstance != 'undefined') {
        this.sitesInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.sitesInstance.setOption(this.themeOption2); }, 1500);
      }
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
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedItem = this.timeIntervals[0].value;
       this.selectedItem2 = this.timeIntervals[0].value;
       this.selectedItem3= this.timeIntervals[0].value;
       this.selectedItem4 = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedItem = this.timeIntervals[0].value;
        this.selectedItem2 = this.timeIntervals[0].value;
        this.selectedItem3= this.timeIntervals[0].value;
        this.selectedItem4 = this.timeIntervals[0].value;

       }else{
        this.timeIntervals = timePeriods;
        this.selectedItem = this.timeIntervals[0].value;
       this.selectedItem2 = this.timeIntervals[0].value;
       this.selectedItem3= this.timeIntervals[0].value;
       this.selectedItem4 = this.timeIntervals[0].value;
       }
      }
    })
   }


  onUserUsageChartInit(e: any) {
    this.userUsageInstance = e;
  }

  onVisitedChartInit(e: any) {
    this.sitesInstance = e;
  }

  reloadCurrentPage(){
    window.location.reload()
  }

  getUserUsage(interval) {
    this.users = [];
    this.downloadData = [];
    this.uploadData = [];
    if (this.userUsageInstance) {
      this.userUsageInstance.setOption(this.baseOptions, true);
      this.userUsageInstance.setOption(this.themeOption);
    }
    this.loading = true;
    this.analyticsService.getWebFilterUserUsage(interval, "100").subscribe((data: UserDataUsage[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          this.users.push(result.username);
          this.downloadData.push((Number(result.download) / 1000).toFixed(2));
          this.uploadData.push((Number(result.upload) / 1000).toFixed(2));
        });
        this.userUsageOption = { xAxis: { data: this.users }, series: [{ name: 'Download', type: 'bar', data: this.downloadData, animationDelay: function (idx) { return idx * 10; } }, { name: 'Upload', type: 'bar', data: this.uploadData, animationDelay: function (idx) { return idx * 10; } }] };
      } else {
        this.users.push("No Data");
        this.downloadData.push({ name: "No Data", value: 0 });
        this.userUsageOption = { xAxis: { data: this.users }, series: [{ data: this.downloadData }] };
      }
      this.loading = false;
    });

  }

  getVisitedSites(interval) {
    this.sites = [];
    this.siteData = [];
    this.highlightedSites = {};
    if (this.sitesInstance) {
      this.sitesInstance.setOption(this.baseOptions2, true);
      this.sitesInstance.setOption(this.themeOption2);
    }
    this.loading2 = true;
    this.analyticsService.getWebFilterWebsitesUsers(interval).subscribe((data: WebsiteStats[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          this.sites.push(result.url);
          this.siteData.push({ name: result.url, value: Number(result.count) });
          this.highlightedSites[result.url] = true;
        });
        this.siteOption = { legend: { data: this.sites, selected: this.highlightedSites }, series: [{ data: this.siteData }] };
      } else {
        this.sites.push("No Data");
        this.siteData.push({ name: "No Data", value: 0 });
        this.highlightedSites["No Data"] = true;
        this.siteOption = { legend: { data: this.sites, selected: this.highlightedSites }, series: [{ data: this.siteData }] };
      }
      this.loading2 = false;
    });
  }

  getTopHosts(interval) {
    this.sources = [];
    this.loading3 = true;
    this.analyticsService.getWebFilterSources(interval).subscribe((data: SourcesStats[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          let usage = (Number(result.total) / 1000).toFixed(2) + "MB"
          this.sources.push({ username: result.username, local_ip: result.src_ip, usage: usage });
        });
      } else {
        this.sources = [{ username: "No Data", local_ip: "-", usage: "-" }];
      }
      this.loading3 = false;
    });
  }

  getExpiredSessionsUsers() {
    this.usernames = [];
    this.analyticsService.getWebFilterUsers().subscribe((data: Usernames[]) => {
      data.forEach(result => {
        this.usernames = [...this.usernames, { username: result.username }];
      });

      this.selectedUser = null;
      this.getTimeSpent();
    });
  }

  getTimeSpent() {
    this.timeSpentTable = [];
    this.loading4 = true;
    this.analyticsService.getWebFilterTimeSpent(this.selectedItem4, this.selectedUser, this.selectedRows).subscribe((data: TimeSpentStats[]) => {
      data.forEach(result => {
        let timeSpent = "";
        if (typeof result.timespent["months"] != "undefined") {
          timeSpent += result.timespent["months"] + " months ";
        }
        if (typeof result.timespent["days"] != "undefined") {
          timeSpent += result.timespent["days"] + " days ";
        }
        if (typeof result.timespent["hours"] != "undefined") {
          timeSpent += result.timespent["hours"] + " hours ";
        }
        if (typeof result.timespent["minutes"] != "undefined") {
          timeSpent += result.timespent["minutes"] + " minutes ";
        }
        if (typeof result.timespent["seconds"] != "undefined") {
          timeSpent += result.timespent["seconds"] + " seconds";
        }
        if (Object.keys(result.timespent).length === 0) {
          timeSpent = "0 seconds";
        }

        this.timeSpentTable.push({
          "src_ip": result.src_ip,
          "url": result.url,
          "time_created": this.local.time_format(result.time_created,this.timeFormat),
          "time_expired": this.local.time_format(result.time_expired,this.timeFormat),
          "timespent": timeSpent,
          "total_data": Number(result.total_data) / 1000,
          "category": result.category
        });
      });
      this.source.load(this.timeSpentTable);
      this.loading4 = false;
    });
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
