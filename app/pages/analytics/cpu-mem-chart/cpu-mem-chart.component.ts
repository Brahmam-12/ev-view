import { Component, AfterViewInit, OnDestroy } from '@angular/core';

import { AnalyticsService } from '../analytics.service';

import { NbThemeService } from '@nebular/theme';

import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../deviceTimePeriods';

import { CpuMemStats } from './cpuMemStats';

import { LocalS } from 'app/auth/utils/Locstorage';



@Component({

  selector: 'cpu-mem-chart',

  templateUrl: './cpu-mem-chart.component.html',

  styleUrls: ['./cpu-mem-chart.component.scss'],
  providers:[LocalS]

})

export class CpuMemChartComponent implements AfterViewInit, OnDestroy {

  colorPalette = ['#fb7293', '#96BFFF'];

  timeIntervals = timePeriods;

  selectedItem = this.timeIntervals[0].value;

  echartsInstance: any;
  timeFormat:any;
  time:any;

  sub: any;

  themeSub: any;

  cpuData = [];

  memData = [];

  legend = [];

  mergeOption: any;

  themeOption: any;

  loading = false;

  loadingOpts = {

    text: 'loading',

    color: this.colorPalette[0],

    textColor: '#000000',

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

          name: "CPU and Memory Utilization",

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

      max: 100,

    },

    series: [

      {

        name: 'Memory Utilization',

        data: this.memData,

        type: 'line',

      },

      {

        name: 'CPU Utilization',

        data: this.cpuData,

        type: 'line',

      }],

  };



  options = this.baseOptions;



  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService, private local:LocalS) { }



  ngAfterViewInit() {
    this.getTimePeriod();
    this.timeFormat = LocalS.getCurrentTime();

    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.timeFormat = value;
        this.reloadCurrentPage();
       
       
      }
    })
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {

      if (value != null)

        this.getData(this.selectedItem);

    });



    this.themeSub = this.themeService.getJsTheme().subscribe(config => {

      const echartColors: any = config.variables.echarts;



      if (config.name == "dark") {

        this.loadingOpts.textColor = '#ffffff';

        this.loadingOpts.maskColor = 'rgba(0, 0, 0, 0.5)';

      } else {

        this.loadingOpts.textColor = '#000000';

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

  reloadCurrentPage(){
    window.location.reload()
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

  onChartInit(e: any) {

    this.echartsInstance = e;

  }


  getData(interval) {

    this.cpuData = [];

    this.memData = [];

    this.legend = [];

    if (this.echartsInstance) {

      this.echartsInstance.setOption(this.baseOptions, true);

      this.echartsInstance.setOption(this.themeOption);

    }

    this.loading = true;

    this.analyticsService.getCPUMemStats(interval).subscribe((data: CpuMemStats[]) => {

      if (data.length != 0) {

        data.forEach(result => {          
          let date2 = this.local.time_format(result.time,this.timeFormat)
          this.cpuData.push([date2, result.cpu_used_percent]);

          this.memData.push([date2, Math.abs(Number(result.memory_used_percent))]);

        });



        let sample = "";



        if (interval != "1 hours" && interval != "3 hours") {

          sample = "max";

        }



        this.legend = ["CPU Utilization", "Memory Utilization"];

        this.mergeOption = {

          legend: { data: this.legend }, dataZoom: { start: 0, end: 100 }, series: [{ name: "Memory Utilization", data: this.memData, showSymbol: false, sampling: sample },

            { name: "CPU Utilization", data: this.cpuData, showSymbol: false, sampling: sample }]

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

