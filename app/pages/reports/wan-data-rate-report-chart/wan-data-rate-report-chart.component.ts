import { Component, AfterViewInit, OnDestroy, OnInit } from '@angular/core';
import { ReportsService } from '../reports.service';
import { NbThemeService } from '@nebular/theme';
import { WanDataRateStats } from './wanDataRateStats';
import { LocalS } from 'app/auth/utils/Locstorage';
import { filter } from 'rxjs/operators'; // Import the filter operator

@Component({
  selector: 'wan-data-rate-report-chart',
  templateUrl: './wan-data-rate-report-chart.component.html',
  styleUrls: ['./wan-data-rate-report-chart.component.scss'],
  providers:[LocalS]
})
export class WanDataRateReportChartComponent implements AfterViewInit, OnDestroy {
  colorPalette = ['#37A2DA', '#67E0E3', '#71df9e', '#9FE6B8', '#ff9f7f', '#E062AE', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#32C5E9', '#FFDB5C', '#fd7b5f', '#fb7293', '#E690D1'];
  echartsInstance: any;
  echartsInstance2: any;
  themeSub: any;
  timeFormat:any
  inRateData = [];
  outRateData = [];
  mergeOption: any;
  mergeOption2: any;
  sub :any;
  themeOption: any;
  loading = false;
  loadingOpts = {
    text: 'loading',
    color: '#9895EE',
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
          result += item.marker + item.seriesName + ": " + item.value[1] + " Mbps</br>";
        });
        return result;
      },
      axisPointer: {
        type: 'line'
      }
    },
    toolbox: {
      left: "left",
      top: "bottom",
      itemSize: 12,
      feature: {
        saveAsImage: {
          name: "WAN Data Rate Summary",
          title: "Save as Image",
          pixelRatio: 2,
          excludeComponents: ['toolbox', 'dataZoom'],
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
      name: 'Mbps',
      nameLocation: 'center',
      nameRotate: 90,
      nameGap: 30,
    },
    series: [{
        data: this.inRateData,
        type: 'line'
    }],
  };

  options = this.baseOptions;

  constructor(private reportsService: ReportsService, private themeService: NbThemeService,private local:LocalS) { }

  ngAfterViewInit() {
    this.timeFormat = LocalS.getCurrentTime();    
 
  // const currentDevice = this.reportsService.getCurrentDevice();
  //   if (currentDevice) {
  //     console.log('Device already set: ' + currentDevice);
  //     this.getData();
  //   }

    // Subscribe to future device changes
    this.sub = this.reportsService.currentDevice.subscribe((value: string) => {
      console.log('Device changed: ' + value);
      this.getData();
    });

     this.sub = this.reportsService.option.subscribe((value: string) => {
      console.log('Device changed: ' + value);
      this.getData();
    });

     this.sub = this.reportsService.period.subscribe((value: string) => {
      console.log('Device changed: ' + value);
      this.getData();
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
      if (typeof this.echartsInstance2 != 'undefined') {
        this.echartsInstance2.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.echartsInstance2.setOption(this.themeOption); }, 1000);
      }
    });
  }

  onChartInit(e: any) {
    this.echartsInstance = e;
  }

  onChartInit2(e: any) {
    this.echartsInstance2 = e;
  }

  getData() {
    console.log("test")
    this.inRateData = [];
    this.outRateData = [];
    if (this.echartsInstance) {
      this.echartsInstance.setOption(this.baseOptions, true);
      this.echartsInstance.setOption(this.themeOption);
    }
    if (this.echartsInstance2) {
      this.echartsInstance2.setOption(this.baseOptions, true);
      this.echartsInstance2.setOption(this.themeOption);
    }
    this.loading = true;
   // console.log("Fetching WAN Data Rate Stats for device: " + this.reportsService.currentDevice.value);
    this.reportsService.getWanDataRateStats().subscribe((data: WanDataRateStats[]) => {
   //   console.log("Fetching WAN Data Rate Stats for device: " + this.reportsService.currentDevice.value);
      if (data.length != 0) {
        let tempData = {};
        let tempData2 = {};
        let legend = [];
        let legend2 = [];
        data.forEach(result => {
          let date2 = this.local.time_format(result.time_period,this.timeFormat)

          try {
            tempData[result.port].push([date2, (Number(result.in_rate) / 125000).toFixed(3)]);
          } catch {
            tempData[result.port] = [];
            tempData[result.port].push([date2, (Number(result.in_rate) / 125000).toFixed(3)]);
          }

          try {
            tempData2[result.port].push([date2, (Number(result.out_rate) / 125000).toFixed(3)]);
          } catch {
            tempData2[result.port] = [];
            tempData2[result.port].push([date2, (Number(result.out_rate) / 125000).toFixed(3)]);
          }
        });

        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);           
          legend.push(interface_label_name);
          this.inRateData.push({ name: interface_label_name, type: 'line', data: tempData[key] });
        });

        Object.keys(tempData2).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);           
          legend2.push(interface_label_name);
          this.outRateData.push({ name: interface_label_name, type: 'line', data: tempData2[key] });
        });

        this.mergeOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.inRateData };
        this.mergeOption2 = { legend: { data: legend2 }, dataZoom: { start: 0, end: 100 }, series: this.outRateData };
      } else {
        let date3 = new Date().getTime();
        this.mergeOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
        this.mergeOption2 = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
      }

      this.loading = false;
    });
  }

  ngOnDestroy() {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
