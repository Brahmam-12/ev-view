import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { ReportsService } from '../reports.service';
import { NbThemeService } from '@nebular/theme';
import { AppHostsStats } from './appHostsStats';

@Component({
  selector: 'app-hosts-report-chart',
  templateUrl: './app-hosts-report-chart.component.html',
  styleUrls: ['./app-hosts-report-chart.component.scss']
})
export class AppHostsReportChartComponent implements AfterViewInit, OnDestroy {
  colorPalette = ['#32C5E9', '#e7bcf3', '#E690D1', '#9d96f5', '#FFDB5C', '#E062AE', '#fb7293', '#8378EA', '#fd7b5f', '#ff9f7f', '#9FE6B8', '#96BFFF', '#37A2DA', '#67E0E3'];
  hostsInstance: any;
  hosts = [];
  hostsData = [];
  hostsOption: any;
  colorIndex = 0;
  sub:any;
  themeSub: any;
  themeOption: any;
  loading = false;
  loadingOpts = {
    text: 'loading',
    color: '#54698D',
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  baseOptions = {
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
    legend: {
      show: false,
    },
    toolbox: {
      left: "right",
      top: "top",
      itemSize: 12,
      feature: {
        saveAsImage: {
          name: "Application Hosts Summary",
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
      data: this.hosts,
    },
    yAxis: {
      axisLabel: {
        formatter: '{value}MB'
      }
    },
    series: [{
      name: 'Application Usage',
      type: 'bar',
      data: this.hostsData,
      animationDelay: function (idx) {
        return idx * 10;
      }
    }]
  };

  options = this.baseOptions;

  constructor(private reportsService: ReportsService, private themeService: NbThemeService) { }

  ngAfterViewInit() {
    this.sub = this.reportsService.currentDevice.subscribe((value: string) => {
      this.getHosts();
    });
        this.sub = this.reportsService.option.subscribe((value: string) => {
      this.getHosts();
    });

     this.sub = this.reportsService.period.subscribe((value: string) => {
      this.getHosts();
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

      if (typeof this.hostsInstance != 'undefined') {
        this.hostsInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.hostsInstance.setOption(this.themeOption); }, 1000);
      }
    });
  }

  onHostsChartInit(e: any) {
    this.hostsInstance = e;
  }

  getHosts() {
    this.hosts = [];
    this.hostsData = [];
    if (this.hostsInstance) {
      this.hostsInstance.setOption(this.baseOptions, true);
      this.hostsInstance.setOption(this.themeOption);
    }
    this.loading = true;
    this.reportsService.getAppHostsStats().subscribe((data: AppHostsStats[]) => {
      if (data.length > 0) {
        this.colorIndex = 0;
        data.forEach(result => {
          this.hosts.push(result.device_name + " - " + result.src_ip);
          this.hostsData.push({ name: result.device_name + " - " + result.src_ip, value: (parseFloat(result.total_bytes) / 1000000).toFixed(2), itemStyle: { color: this.colorPalette[this.colorIndex] } });
          this.colorIndex += 1;
          if (this.colorIndex > 13) {
            this.colorIndex = 0;
          }
        });
        this.hostsOption = { xAxis: { data: this.hosts }, series: [{ data: this.hostsData }] };
      } else {
        this.hosts.push("No Data");
        this.hostsData.push({ name: "No Data", value: 0 });
        this.hostsOption = { xAxis: { data: this.hosts }, series: [{ data: this.hostsData }] };
      }
      this.loading = false;
    });
  }

  ngOnDestroy() {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
