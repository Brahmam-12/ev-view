import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../../analytics/analytics.service';
import { NbThemeService } from '@nebular/theme';
import { WanOptIPs } from './wanOptIPs';
import { WanOptStats } from './wanOptStats';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../../analytics/deviceTimePeriods';
import { LocalS } from 'app/auth/utils/Locstorage';

@Component({
  selector: 'wan-opt',
  templateUrl: './wan-opt.component.html',
  styleUrls: ['./wan-opt.component.scss'],
  providers:[LocalS]
})
export class WanOptComponent implements AfterViewInit, OnDestroy {
  colorPalette = ['#32C5E9', '#e7bcf3', '#E690D1', '#9d96f5', '#FFDB5C', '#E062AE', '#fb7293',
    '#8378EA', '#fd7b5f', '#ff9f7f', '#9FE6B8', '#96BFFF', '#37A2DA', '#67E0E3'];
  timeIntervals = timePeriods;
  selectedTime = this.timeIntervals[0].value;
  selectedIP = "No_IP";
  echartsInstance: any;
  timeFormat:any;
  sub: any;
  time:any;
  themeSub: any;
  lanInData = [];
  lanOutData = [];
  wanInData = [];
  wanOutData = [];
  ipAddresses = [];
  legend = [];
  mergeOption: any;
  themeOption: any;
  loading = false;
  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  baseOptions = {
    color: this.colorPalette,
    legend: {
      type: 'scroll'
    },
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        var date = new Date(params[0].value[0]);
        var day = [(date.getMonth() + 1), date.getDate()];
        var time = [date.getHours(), (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(), (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()];
        var result = day.join('/') + ", " + time.join(':') + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value[1] + " MB</br>";
        });
        return result;
      },
      axisPointer: {
        type: 'line'
      }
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
          name: "WAN Optimization",
          title: "Save as Image",
          pixelRatio: 2,
          excludeComponents: ['toolbox', 'dataZoom'],
        },
      },
    },
    dataZoom: [{ type: 'inside' }, { }],
    xAxis: {
      name: "Time",
      nameLocation: "center",
      type: 'time',
      nameGap: 20,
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
    },
    yAxis: {
      type: 'value',
      name: 'MB',
      nameLocation: 'center',
      nameRotate: 90,
      nameGap: 30,
    },
    series: [
      {
        name: "LAN In",
        data: this.lanInData,
        type: 'line',
      }, {
        name: "LAN Out",
        data: this.lanOutData,
        type: 'line',
      }, {
        name: "WAN In",
        data: this.wanInData,
        type: 'line',
      }, {
        name: "WAN Out",
        data: this.wanOutData,
        type: 'line',
      }
    ],
  };

  options = this.baseOptions;

  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService,private local:LocalS) { }

  ngAfterViewInit() {
    this.getTimePeriod()
    this.timeFormat = LocalS.getCurrentTime();
    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.reloadCurrentPage()
      }
    })
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null)
        this.updateIPs();
    });

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      const echartColors: any = config.variables.echarts;

      if (config.name == "dark") {
        this.loadingOpts.textColor = '#fff';
        this.loadingOpts.maskColor = 'rgba(0, 0, 0, 0.5)';
      } else {
        this.loadingOpts.textColor = '#000';
        this.loadingOpts.maskColor = 'rgba(255, 255, 255, 0.8)';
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

      if (typeof this.echartsInstance != 'undefined') {
        this.echartsInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.echartsInstance.setOption(this.themeOption); }, 100);
      }
    });
  }

  getTimePeriod(){
    this.analyticsService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
       this.selectedTime = this.timeIntervals[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedTime = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedTime = this.timeIntervals[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.selectedTime = this.timeIntervals[0].value;
       }
      }
    })
   }

  onChartInit(e: any) {
    this.echartsInstance = e;
  }

  updateSelectedTime(interval) {
    this.selectedTime = interval;
    if (this.selectedTime != "custom") {
      this.getData(this.selectedIP);
    } else {

    }
  }

  updateSelectedIP(IP) {
    this.selectedIP = IP;
    this.getData(this.selectedIP);
  }

  updateIPs() {
    this.ipAddresses = [];
    this.analyticsService.getWanOptIps().subscribe((data: WanOptIPs[]) => {
      data.forEach(result => {
        this.ipAddresses.push(result.ip_address);
      });
      try {
        this.selectedIP = this.ipAddresses[0];
      } catch {
        this.selectedIP = "No_IP_Addresses";
      }
      this.getData(this.selectedIP);
    });
  }

  onRangeChange(event) {
    if (event.start && event.end) {
      //console.log(event.start);
      //console.log(event.end);
      //this.getData(this.selectedIP);
    }
  }

  reloadCurrentPage(){
    window.location.reload()
  }

  getData(IP) {
    this.lanInData = [];
    this.lanOutData = [];
    this.wanInData = [];
    this.wanOutData = [];
    this.legend = [];
    if (this.echartsInstance) {
      this.echartsInstance.setOption(this.baseOptions, true);
      this.echartsInstance.setOption(this.themeOption);
    }
    this.loading = true;
    this.analyticsService.getWanOptStats(this.selectedTime, IP).subscribe((data: WanOptStats[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          let date2 =this.local.time_format(result.time,this.timeFormat)

          this.lanInData.push([date2, (Number(result.lan_in_bytes) / 1000000) ]);
          this.lanOutData.push([date2, (Number(result.lan_out_bytes) / 1000000) ]);
          this.wanInData.push([date2, (Number(result.wan_in_bytes) / 1000000) ]);
          this.wanOutData.push([date2, (Number(result.wan_out_bytes) / 1000000) ]);
        });

        this.legend = ["LAN In", "LAN Out", "WAN In", "WAN Out"];
        this.mergeOption = {
          legend: { data: this.legend }, dataZoom: { start: 0, end: 100 }, series: [{ name: "LAN In", data: this.lanInData }, { data: this.lanOutData }, { data: this.wanInData }, { data: this.wanOutData }]
        };
      } else {
        let date3 = new Date().getTime();
        this.legend = ["No Data"];
        this.mergeOption = {
          legend: { data: this.legend }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]
        };
      }

      this.loading = false;
    });
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }

}
