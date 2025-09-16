import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { ReportsService } from '../reports.service';
import { NbThemeService } from '@nebular/theme';
import { InterfaceUsageStats } from './interfaceUsageStats';
import { LocalS } from 'app/auth/utils/Locstorage';

@Component({
  selector: 'interface-usage-report-chart',
  templateUrl: './interface-usage-report-chart.component.html',
  styleUrls: ['./interface-usage-report-chart.component.scss'],
  providers:[LocalS]
})
export class InterfaceUsageReportChartComponent implements AfterViewInit, OnDestroy {
  colorPalette = ['#37A2DA', '#67E0E3', '#71df9e', '#9FE6B8', '#ff9f7f', '#E062AE', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#32C5E9', '#FFDB5C', '#fd7b5f', '#fb7293', '#E690D1'];
  echartsInstance: any;
  echartsInstance2: any;
  themeSub: any;
  timeFormat:any
  uploadData = [];
  downloadData = [];
  mergeOption: any;
  sub:any;
  mergeOption2: any;
  themeOption: any;
  loading = false;
  loadingOpts = {
    text: 'loading',
    color: '#1DCCBF',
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
          result += item.marker + item.seriesName + ": " + item.value[1] + "MB</br>";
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
          name: "Interface Usage Summary",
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
    series: [{
      data: this.downloadData,
      type: 'line'
    }],
  };

  options = this.baseOptions;

  constructor(private reportsService: ReportsService, private themeService: NbThemeService,private local:LocalS) { }

  ngAfterViewInit() {
    this.sub = this.reportsService.currentDevice.subscribe((value: string) => {
      this.getData();
    });

        this.sub = this.reportsService.option.subscribe((value: string) => {
      this.getData();
    });

     this.sub = this.reportsService.period.subscribe((value: string) => {
      this.getData();
    });


    this.timeFormat = LocalS.getCurrentTime();    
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
    this.uploadData = [];
    this.downloadData = [];
    if (this.echartsInstance) {
      this.echartsInstance.setOption(this.baseOptions, true);
      this.echartsInstance.setOption(this.themeOption);
    }
    if (this.echartsInstance2) {
      this.echartsInstance2.setOption(this.baseOptions, true);
      this.echartsInstance2.setOption(this.themeOption);
    }
    this.loading = true;
    this.reportsService.getInterfaceUsageStats().subscribe((data: InterfaceUsageStats[]) => {
      if (data.length > 0) {
        let tempData = {};
        let tempData2 = {};
        let legend = [];
        let legend2 = [];
        data.forEach(result => {
          let date2 = this.local.time_format(result.time_period,this.timeFormat)

          try {
            tempData[result.wan_interface].push([date2, (parseFloat(result.bandwidth_upload_used) / 1000000).toFixed(2)]);
          } catch {
            tempData[result.wan_interface ] = [];
            tempData[result.wan_interface].push([date2, (parseFloat(result.bandwidth_upload_used) / 1000000).toFixed(2)]);
          }

          try {
            tempData2[result.wan_interface].push([date2, (parseFloat(result.bandwidth_download_used) / 1000000).toFixed(2)]);
          } catch {
            tempData2[result.wan_interface] = [];
            tempData2[result.wan_interface].push([date2, (parseFloat(result.bandwidth_download_used) / 1000000).toFixed(2)]);
          }
        });

        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);           
          legend.push(interface_label_name);
          this.uploadData.push({ name: interface_label_name, type: 'line', data: tempData[key] });
        });

        Object.keys(tempData2).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);           
          legend2.push(interface_label_name);
          this.downloadData.push({ name: interface_label_name, type: 'line', data: tempData2[key] });
        });

        this.mergeOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.uploadData };
        this.mergeOption2 = { legend: { data: legend2 }, dataZoom: { start: 0, end: 100 }, series: this.downloadData };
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
