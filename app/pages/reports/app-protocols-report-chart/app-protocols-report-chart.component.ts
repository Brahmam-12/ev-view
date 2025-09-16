import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { ReportsService } from '../reports.service';
import { NbThemeService } from '@nebular/theme';
import { AppProtocolsStats } from './appProtocolsStats';

@Component({
  selector: 'app-protocols-report-chart',
  templateUrl: './app-protocols-report-chart.component.html',
  styleUrls: ['./app-protocols-report-chart.component.scss']
})
export class AppProtocolsReportChartComponent implements AfterViewInit, OnDestroy {
  colorPalette3 = ['#9d96f5', '#FFDB5C', '#E062AE', '#fb7293', '#8378EA', '#fd7b5f', '#ff9f7f', '#9FE6B8', '#96BFFF', '#37A2DA', '#67E0E3', '#32C5E9', '#e7bcf3', '#E690D1'];
  protocolInstance: any;
  protocols = [];
  protocolData = [];
  protocolOption: any;
  themeSub: any;
  themeOption: any;
  colorIndex = 0;
  sub:any;
  loading = false;
  loadingOpts = {
    text: 'loading',
    color: '#54698D',
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  baseOptions = {
    color: this.colorPalette3,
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
    legend: {
      show: false,
    },
    toolbox: {
      left: "right",
      top: "top",
      itemSize: 12,
      feature: {
        saveAsImage: {
          name: "Application Protocol Summary",
          title: "Save as Image",
          pixelRatio: 2,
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
      data: this.protocols,
    },
    yAxis: {
      axisLabel: {
        formatter: '{value}MB'
      }
    },
    series: [{
      name: 'Protocol',
      type: 'bar',
      data: this.protocolData,
      animationDelay: function (idx) {
        return idx * 10;
      }
    }]
  };

  options = this.baseOptions;

  constructor(private reportsService: ReportsService, private themeService: NbThemeService) { }

  ngAfterViewInit() {
    this.sub = this.reportsService.currentDevice.subscribe((value: string) => {
      this.getProtocols();
    });

        this.sub = this.reportsService.option.subscribe((value: string) => {
      this.getProtocols();
    });

     this.sub = this.reportsService.period.subscribe((value: string) => {
      this.getProtocols();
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

      if (typeof this.protocolInstance != 'undefined') {
        this.protocolInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.protocolInstance.setOption(this.themeOption); }, 1000);
      }
    });
  }

  onProtocolChartInit(e: any) {
    this.protocolInstance = e;
  }

  getProtocols() {
    this.protocols = [];
    this.protocolData = [];
    if (this.protocolInstance) {
      this.protocolInstance.setOption(this.baseOptions, true);
      this.protocolInstance.setOption(this.themeOption);
    }
    this.loading = true;
    this.reportsService.getAppProtocolStats().subscribe((data: AppProtocolsStats[]) => {
      if (data.length > 0) {
        this.colorIndex = 0;
        data.forEach(result => {
          this.protocols.push(result.device_name + " - " + result.protocol);
          this.protocolData.push({ name: result.device_name + " - " + result.protocol, value: (parseFloat(result.total_bytes) / 1000000).toFixed(2), itemStyle: { color: this.colorPalette3[this.colorIndex] } });
          this.colorIndex += 1;
          if (this.colorIndex > 13) {
            this.colorIndex = 0;
          }
        });
        this.protocolOption = { xAxis: { data: this.protocols }, series: [{ data: this.protocolData }] };
      } else {
        this.protocols.push("No Data");
        this.protocolData.push({ name: "No Data", value: 0 });
        this.protocolOption = { xAxis: { data: this.protocols }, series: [{ data: this.protocolData }] };
      }
      this.loading = false;
    });
  }

  ngOnDestroy() {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
