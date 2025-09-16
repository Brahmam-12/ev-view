import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { ReportsService } from '../reports.service';
import { NbThemeService } from '@nebular/theme';
import { AppVisibilityStats } from './appVisibilityStats';

@Component({
  selector: 'applications-report-chart',
  templateUrl: './applications-report-chart.component.html',
  styleUrls: ['./applications-report-chart.component.scss']
})
export class ApplicationsReportChartComponent implements AfterViewInit, OnDestroy {
  colorPalette = ['#54698D', '#1DCCBF', '#0DC2D9', '#E6717C', '#9895EE', '#0DC2D9', '#FE8F60', '#6CA1E9', '#7DC37D', '#FD90B5', '#1FCAA0', '#95AEC5', '#EF7EAD', '#1DCCBF', '#8B9AE3', '#87B8FA'];
  echartsInstance: any;
  themeSub: any;
  applicationsData = [];
  barChartData = [];
  colorIndex = 0;
  mergeOption: any;
  themeOption: any;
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
          name: "Applications Summary",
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
      data: this.applicationsData,
    },
    yAxis: {
      axisLabel: {
        formatter: '{value}MB'
      }
    },
    series: [{
      name: 'Application Usage',
      type: 'bar',
      data: this.barChartData,
      animationDelay: function (idx) {
        return idx * 10;
      }
    }]
  };

  options = this.baseOptions;

  constructor(private reportsService: ReportsService, private themeService: NbThemeService) { }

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

  getData() {
    this.applicationsData = [];
    this.barChartData = [];
    if (this.echartsInstance) {
      this.echartsInstance.setOption(this.baseOptions, true);
      this.echartsInstance.setOption(this.themeOption);
    }
    this.loading = true;
    this.reportsService.getApplicationStats().subscribe((data: AppVisibilityStats[]) => {
      if (data.length > 0) {
        this.colorIndex = 0;
        data.forEach(result => {
          this.applicationsData.push(result.device_name + " - " + result.application);
          this.barChartData.push({ name: result.device_name + " - " + result.application, value: (parseFloat(result.total_bytes) / 1000000).toFixed(2), itemStyle: { color: this.colorPalette[this.colorIndex] } });
          this.colorIndex += 1;
          if (this.colorIndex > 13) {
            this.colorIndex = 0;
          }
        });
        this.mergeOption = { xAxis: { data: this.applicationsData }, series: [{ data: this.barChartData }] };
      } else {
        this.applicationsData.push("No Data");
        this.barChartData.push({ name: "No Data", value: 0 });
        this.mergeOption = { xAxis: { data: this.applicationsData }, series: [{ data: this.barChartData }] };
      }

      this.loading = false;
    });
  }

  ngOnDestroy() {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
