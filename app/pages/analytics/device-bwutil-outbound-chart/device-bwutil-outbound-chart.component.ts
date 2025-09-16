import { Component, AfterViewInit, OnDestroy } from '@angular/core';

import { AnalyticsService } from '../analytics.service';

import { NbThemeService } from '@nebular/theme';

import { OutboundStats } from './outboundStats';

import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../deviceTimePeriods';
import { LocalS } from 'app/auth/utils/Locstorage';



@Component({

  selector: 'device-bwutil-outbound-chart',

  templateUrl: './device-bwutil-outbound-chart.component.html',

  styleUrls: ['./device-bwutil-outbound-chart.component.scss'],
  providers:[LocalS]

})

export class DeviceBwutilOutboundChartComponent implements AfterViewInit, OnDestroy {

  colorPalette = ['#37A2DA', '#67E0E3', '#71df9e', '#9FE6B8', '#ff9f7f', '#E062AE', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#32C5E9', '#FFDB5C', '#fd7b5f', '#fb7293', '#E690D1'];

  timeIntervals = timePeriods;

  selectedItem = this.timeIntervals[0].value;

  echartsInstance: any;
  timeFormat:any


  sub: any;

  time:any;

  themeSub: any;

  outboundData = [];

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

      confine: true,

      formatter: function (params) {

        var date = new Date(params[0].value[0]);

        var day = [(date.getMonth() + 1), date.getDate()];

        var time = [date.getHours(), (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(), (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()];

        var result = day.join('/') + ", " + time.join(':') + '</br>';

        params.forEach(function (item) {

          result += item.marker + item.seriesName + ": " + item.value[1] + "%</br>";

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

          name: "Upload Bandwidth Utilization",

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

      axisLabel: {

        formatter: '{value}%'

      },

      min: 0,

      //max: 100,

    },

    series: [{

      data: this.outboundData,

      type: 'line'

    }],

  };



  options = this.baseOptions;



  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService,private local:LocalS) { }



  ngAfterViewInit() {
    this.getTimePeriod()
    this.timeFormat = LocalS.getCurrentTime();
    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.timeFormat = value;
        this.getData(this.selectedItem);
       
       
      }
    })
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {

      if (value != null)

        this.getData(this.selectedItem);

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

        setTimeout(() => { this.echartsInstance.setOption(this.themeOption); }, 1000);

      }

    });

  }



  onChartInit(e: any) {

    this.echartsInstance = e;

  }


  
  getTimePeriod(){
    this.analyticsService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
       this.selectedItem = this.timeIntervals[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedItem = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedItem = this.timeIntervals[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.selectedItem = this.timeIntervals[0].value;
       }
      }
    })
   }



  getData(interval) {

    this.outboundData = [];

    this.legend = [];

    if (this.echartsInstance) {

      this.echartsInstance.setOption(this.baseOptions, true);

      this.echartsInstance.setOption(this.themeOption);

    }

    this.loading = true;

    this.analyticsService.getOutboundStats(interval).subscribe((data: OutboundStats[]) => {

      if (data.length != 0) {

        let tempData = {};

        data.forEach(result => {

          let date2 = this.local.time_format(result.time,this.timeFormat)


          try {

            tempData[result.wan_interface].push([date2, result.out_percent]);

          } catch {

            tempData[result.wan_interface] = [];

            tempData[result.wan_interface].push([date2, result.out_percent]);

          }

        });



        let sample = "";



        if (interval != "1 hours" && interval != "3 hours") {

          sample = "max";

        }



        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);           
          this.legend.push(interface_label_name);
          this.outboundData.push({ name: interface_label_name, type: 'line', showSymbol: false, data: tempData[key], sampling: sample });
        });



        this.mergeOption = {

          legend: { data: this.legend }, dataZoom: { start: 0, end: 100 }, series: this.outboundData

        };

      } else {

        let date3 = new Date().getTime();

        this.mergeOption = {

          legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]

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

