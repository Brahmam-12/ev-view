import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { ReportsService } from '../reports.service';
import { NbThemeService } from '@nebular/theme';
import { CpuMemStats } from './cpuMemStats';
import { LocalS } from 'app/auth/utils/Locstorage';
import { AnalyticsService } from 'app/pages/analytics/analytics.service';

@Component({
  selector: 'cpu-mem-report-chart',
  templateUrl: './cpu-mem-report-chart.component.html',
  styleUrls: ['./cpu-mem-report-chart.component.scss'],
  providers:[LocalS]
})
export class CpuMemReportChartComponent implements AfterViewInit, OnDestroy {
  echartsInstance: any;
  themeSub: any;
  cpuData = [];
  memData = [];
  legend = [];
  time:any;
  sub:any;
  mergeOption: any;
  themeOption: any;
  timeFormat:any
  loading = false;
  loadingOpts = {
    text: 'loading',
    color: '#0079BC',
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  baseOptions = {
    color: ['#96BFFF', '#fb7293'],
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
          name: "CPU and Memory Utilization Summary",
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
        name: 'CPU Utilization',
        data: this.cpuData,
        type: 'line',
      },
      {
        name: 'Memory Utilization',
        data: this.memData,
        type: 'line',
      }
    ],
  };

  options = this.baseOptions;

  constructor(private reportsService: ReportsService, private themeService: NbThemeService,private local:LocalS,private analyticsService:AnalyticsService) { }

  ngAfterViewInit() {
    this.timeFormat = LocalS.getCurrentTime();
    this.timeFormat = LocalS.getCurrentTime();
    this.sub = this.reportsService.currentDevice.subscribe((value: string) => {
      this.getData();
    });
    this.sub = this.reportsService.option.subscribe((value: string) => {
      this.getData();
    });

     this.sub = this.reportsService.period.subscribe((value: string) => {
      this.getData();
    });

    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.reloadCurrentPage()
      }
    })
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

  onChartInit(e: any) {
    this.echartsInstance = e;
  }
  reloadCurrentPage(){
    window.location.reload()
  }
  getData() {
    this.cpuData = [];
    this.memData = [];
    this.legend = [];
    if (this.echartsInstance) {
      this.echartsInstance.setOption(this.baseOptions, true);
      this.echartsInstance.setOption(this.themeOption);
    }
    this.loading = true;
    this.reportsService.getCpuMemUtilStats().subscribe((data: CpuMemStats[]) => {
      if (data.length != 0) {
        data.forEach(result => {
           let date2 =this.local.time_format(result.time_period,this.timeFormat)
          this.cpuData.push([date2, result.cpu]);
          this.memData.push([date2, Math.abs(Number(result.mem))]);
        });

        this.legend = ["CPU Utilization", "Memory Utilization"];
        this.mergeOption = {
          legend: { data: this.legend }, dataZoom: { start: 0, end: 100 }, series: [{ name: "Memory Utilization", data: this.memData }, { name: "CPU Utilization", data: this.cpuData }]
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
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
