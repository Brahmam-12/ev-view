import { Component, AfterViewInit, OnInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../../analytics/analytics.service';
import { NbThemeService } from '@nebular/theme';
import { timePeriods, timePeriods1, timePeriods2, timePeriods3 } from '../../analytics/deviceTimePeriods';
import { CpuMemStats } from './cpuMemStats';
import { DiskUsageStats } from './diskUsageStats';
import { LocalS } from 'app/auth/utils/Locstorage';
import { TempStats } from './tempStats';
import { interval } from 'rxjs';
import { max } from 'rxjs-compat/operator/max';
import { LiveStats } from './liveStats';
import { formatDate } from '@angular/common';
import { CustomerName } from 'app/pages/details-pages/customerData';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
const htmlToPdfmake = require("html-to-pdfmake");
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'system',
  templateUrl: './system.component.html',
  styleUrls: ['./system.component.scss'],
  providers: [LocalS]
})
export class SystemComponent implements OnInit, OnDestroy {
  colorPalette = ['#fb7293', '#96BFFF'];
  diskUsagePalette = ['#37A2DA', '#71df9e', '#FFDB5C', '#ff9f7f', '#fb7293', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF'];
  selectedDevice = "";
  timeIntervals = timePeriods;
  timeIntervals1 = timePeriods;
  selectedItem = this.timeIntervals[0].value;
  selectedItem1 = this.timeIntervals1[0].value;
  echartsInstance: any;
  tempBarOptions: any = {};
  legend: any[] = [];
  refresh: any;;
  gaugeRingOptions: any;
  echartsInstance1: any;
  timeFormat: any
  echartsInstance2: any;
  time: any;
  sub: any;
  themeSub: any;
  cpuData = [];
  cputempData = [];
  cputempData1 = [];
  memData = [];
  diskUsageData = []
  mergeOption: any;
  theme = '';
  fontColor: any;
  mergeOption2: any;
  isdark = false;
  mergeOption3: any;
  mergeOption4: any;
  customerName: any;
  themeOption: any;
  themeOption2: any;
  loading = false;
  loading2 = false;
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
          name: "CPU and Memory Utilization",
          title: "Save as Image",
          pixelRatio: 2,
          excludeComponents: ['toolbox', 'dataZoom'],
        },
      },
    },
    dataZoom: [{ type: 'inside' }, {}],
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

  baseOptions1 = {
    color: this.colorPalette,
    legend: {
      type: 'scroll'
    },
    tooltip: {
      trigger: 'axis',
      confine: true,
      formatter: function (params) {
        const date = new Date(params[0].value[0]);
        const day = [(date.getMonth() + 1), date.getDate()];
        const time = [
          date.getHours(),
          (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(),
          (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()
        ];
        let result = day.join('/') + ", " + time.join(':') + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value[1] + "°C</br>";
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
          name: "CPU Temperature History",
          title: "Save as Image",
          pixelRatio: 2,
          excludeComponents: ['toolbox', 'dataZoom'],
        },
      },
    },
    dataZoom: [{ type: 'inside' }, {}],
    xAxis: {
      name: "Time",
      nameLocation: "center",
      type: 'time',
      nameGap: 20,
      axisLabel: {
        formatter: function (value, index) {
          const date = new Date(value);
          const day = [(date.getMonth() + 1), date.getDate()];
          if (index === 0) {
            day.unshift(date.getFullYear());
          }
          const time = [
            date.getHours(),
            (date.getMinutes() < 10 ? '0' : '') + date.getMinutes(),
            (date.getSeconds() < 10 ? '0' : '') + date.getSeconds()
          ];
          return day.join('/') + ", " + time.join(':');
        }
      },
    },
    yAxis: {
      type: 'value',
      name: 'Temperature (°C)',
      nameLocation: 'center',
      nameGap: 45,
      axisLabel: {
        formatter: '{value}°C'
      },
      min: 0,
      // max: 100, // optional
    },
    series: {
      data: this.cputempData,
      type: 'line'
    },
  };


  baseOptions2 = {
    color: this.diskUsagePalette,
    tooltip: {
      trigger: 'item',
      confine: true,
      formatter: "{a} <br/>{b}: {c}GB ({d}%)",
    },
    toolbox: {
      left: "right",
      top: "bottom",
      itemSize: 12,
      feature: {
        saveAsImage: {
          name: "Disk Usage",
          title: "Save as Image",
          pixelRatio: 2
        },
      },
    },
    legend: {
      orient: 'vertical',
      top: 1,
      right: 1,
      data: ["var_used", "var_free", "root_used", "root_free", "rw_used", "rw_free"]
    },
    series: [
      {
        name: 'Disk Usage',
        type: 'pie',
        radius: ['50%', '70%'],
        avoidLabelOverlap: true,
        label: {
          normal: {
            show: true,
            fontSize: '14',
            formatter: "{c}GB ({d}%)",
          },
          emphasis: {
            show: true,
            textStyle: {
              fontSize: '20',
              fontWeight: 'bold'
            }
          }
        },
        data: this.diskUsageData,
      }
    ]
  };

  options = this.baseOptions;
  options2 = this.baseOptions2;
  options3 = this.baseOptions1;

  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService, private local: LocalS) {
    this.getTheme();
  }
  getTheme() {
    this.theme = LocalS.getCurrentTheme();
    return this.theme;
  }


  ngOnInit() {
    this.getTimePeriod()
    // this.getCustomerName()
    this.timeFormat = LocalS.getCurrentTime();
    this.time = this.analyticsService.currentTime.subscribe((value: string) => {
      if (value != null) {
        this.reloadCurrentPage()
      }
    })

    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.selectedDevice = value;
        this.getCPUMemChart(this.selectedItem);
        this.getDiskUsage();
        this.getData(this.selectedItem1);
        this.getData1();
        this.getCustomerName()
      }
      this.refresh = interval(30000).subscribe(x => {
        this.getData1();
      });
    });

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      const echartColors: any = config.variables.echarts;

      if (config.name == "dark") {
        this.loadingOpts.textColor = '#fff';
        this.loadingOpts.maskColor = 'rgba(0, 0, 0, 0.5)';
        this.isdark = true
        this.getData1();
      } else {
        this.loadingOpts.textColor = '#000';
        this.loadingOpts.maskColor = 'rgba(255, 255, 255, 0.8)';
        this.isdark = false
        this.getData1();
      }
      this.fontColor = this.isdark ? '#fff' : '#000';

      this.themeOption = {
        backgroundColor: echartColors.bg,
        color: ['#9FE6B8', '#459fff', '#96BFFF', '#37A2DA', '#fb7293', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293'], // <--- Add this line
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

      this.themeOption2 = {
        backgroundColor: echartColors.bg,
        legend: {
          textStyle: {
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

      if (typeof this.echartsInstance != 'undefined') {
        this.echartsInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.echartsInstance.setOption(this.themeOption); }, 100);
      }
      if (typeof this.echartsInstance2 != 'undefined') {
        this.echartsInstance2.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.echartsInstance2.setOption(this.themeOption2); }, 100);
      }
      if (typeof this.echartsInstance1 != 'undefined') {
        this.echartsInstance1.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.echartsInstance1.setOption(this.themeOption); }, 100);
      }
    });
  }

  onChartInit(e: any) {
    this.echartsInstance = e;
  }

  onChartTwoInit(e: any) {
    this.echartsInstance2 = e;
  }

  onChartThreeInit(e: any) {
    this.echartsInstance1 = e;
  }

  getTimePeriod() {
    this.analyticsService.getTimePeriod().subscribe((data) => {
      if (data) {
        if (data === 'last_month') {
          this.timeIntervals = timePeriods1;
          this.selectedItem = this.timeIntervals[0].value;
        } else if (data == 'last_3months') {
          this.timeIntervals = timePeriods2;
          this.selectedItem = this.timeIntervals[0].value;
        } else if (data == 'last_6months') {
          this.timeIntervals = timePeriods3;
          this.selectedItem = this.timeIntervals[0].value;
        } else {
          this.timeIntervals = timePeriods;
          this.selectedItem = this.timeIntervals[0].value;
        }
      }
    })
  }


  reloadCurrentPage() {
    window.location.reload()
  }

  updateSelectedTime(interval) {
    this.selectedItem = interval;
    this.selectedItem1 = interval;
    if (this.selectedItem != "custom") {
      this.getCPUMemChart(this.selectedItem);
      this.getData(this.selectedItem1);
    } else {

    }
  }

  onRangeChange(event) {
    if (event.start && event.end) {
      //console.log(event.start);
      //console.log(event.end);
      //this.getData(this.selectedIP);
    }
  }

  getCustomerName() {
    this.analyticsService.getCustomerName().subscribe((data: CustomerName) => {
      console.log(data)
      if (data) {
        this.customerName = data.name
      } else {
        this.customerName = "No Data";
      }
    });
  }


  getCPUMemChart(interval) {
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
          let date2 = this.local.time_format(result.time, this.timeFormat)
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

  getDiskUsage() {
    this.diskUsageData = [];
    if (this.echartsInstance2) {
      this.echartsInstance2.setOption(this.baseOptions2, true);
      this.echartsInstance2.setOption(this.themeOption2);
    }
    this.loading2 = true;
    this.analyticsService.getDiskUsage().subscribe((data: DiskUsageStats[]) => {
      if (data.length > 0) {
        let root_free = ((Number(data[0].root_total) - Number(data[0].root_used)) / 1000000).toFixed(2);
        let rw_free = ((Number(data[0].rw_total) - Number(data[0].rw_used)) / 1000000).toFixed(2);
        let var_free = ((Number(data[0].var_total) - Number(data[0].var_used)) / 1000000).toFixed(2);
        let root_used = (Number(data[0].root_used) / 1000000).toFixed(2);
        let rw_used = (Number(data[0].rw_used) / 1000000).toFixed(2);
        let var_used = (Number(data[0].var_used) / 1000000).toFixed(2);

        this.diskUsageData = [
          { name: 'var_used', value: var_used }, { name: 'var_free', value: var_free },
          { name: 'root_used', value: root_used }, { name: 'root_free', value: root_free },
          { name: 'rw_used', value: rw_used }, { name: 'rw_free', value: rw_free }
        ];
      } else {
        this.diskUsageData = [{ name: 'No Data', value: 0 }];
      }
      this.mergeOption2 = { series: [{ data: this.diskUsageData }] };
      this.loading2 = false;
    });
  }


  getData(interval) {
    this.cputempData = [];
    this.legend = [];
    if (this.echartsInstance1) {
      this.echartsInstance1.setOption(this.baseOptions1, true);
      this.echartsInstance1.setOption(this.themeOption);
    }
    this.loading = true;
    this.analyticsService.getTempStats(interval).subscribe((data: TempStats[]) => {
      console.log(data)
      if (data.length != 0) {
        let tempData = {};
        data.forEach(result => {
          let date2 = this.local.time_format(result.time, this.timeFormat)

          try {
            tempData[result.label].push([date2, result.current]);
          } catch {
            tempData[result.label] = [];
            tempData[result.label].push([date2, result.current]);
          }
        });

        let sample = "";

        if (interval != "1 hours" && interval != "3 hours") {
          sample = "max";
        }

        Object.keys(tempData).forEach(key => {
          console.log(tempData[key])
          //  let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);           
          this.legend.push(key);
          this.cputempData.push({ name: key, type: 'line', showSymbol: false, data: tempData[key], sampling: sample });
        });

        this.mergeOption3 = {
          legend: { data: this.legend }, dataZoom: { start: 0, end: 100 }, series: this.cputempData
        };
      } else {
        let date3 = new Date().getTime();
        this.mergeOption3 = {
          legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]
        };
      }

      this.loading = false;
    });
  }

  gaugeConfigs: any[] = [];


  getData1() {
    this.loading = true;

    this.analyticsService.getTempLiveStats(this.selectedItem).subscribe((data: LiveStats[]) => {
      this.gaugeConfigs = []; // Clear previous configs

      if (data && data.length > 0) {
        data.forEach((item, index) => {
          const gaugeOption = this.createGaugeOption(item.current, item.label || `Sensor ${index + 1}`);
          this.gaugeConfigs.push(gaugeOption);
        });
      } else {
        // Fallback: show one gauge with 0°C
        const defaultGauge = this.createGaugeOption(0, 'No Data');
        this.gaugeConfigs.push(defaultGauge);
      }

      this.loading = false;
    }, error => {
      console.error("Error loading temperature data", error);
      this.loading = false;

      // Fallback on error too
      this.gaugeConfigs = [this.createGaugeOption(0, 'Error')];
    });
  }


  // private createGaugeOption(value: number, label: string) {
  //   this.fontColor = this.isdark ? '#fff' : '#000';
  //   return {
  //     series: [
  //       {
  //         type: 'gauge',
  //         startAngle: 180,
  //         endAngle: 0,
  //         center: ['50%', '60%'],
  //         radius: '100%',
  //         min: 0,
  //         max: 100,
  //         splitNumber: 10,
  //         axisLine: {
  //           lineStyle: {
  //             width: 15,
  //             color: [
  //               [0.3, '#00E396'],
  //               [0.7, '#FEB019'],
  //               [1, '#c23531']
  //             ]
  //           }
  //         },
  //         pointer: {
  //           itemStyle: {
  //             color: '#fff'
  //           },
  //           width: 8,
  //           length: '60%'
  //         },
  //         progress: {
  //           show: true,
  //           width: 15
  //         },
  //         axisTick: {
  //           distance: -30,
  //           length: 8,
  //           lineStyle: {
  //             color: '#fff',
  //             width: 1
  //           }
  //         },
  //         splitLine: {
  //           distance: -32,
  //           length: 15,
  //           lineStyle: {
  //             color: '#fff',
  //             width: 2
  //           }
  //         },
  //         axisLabel: {
  //           distance: -40,
  //           color: this.fontColor,
  //           fontSize: 12,
  //           formatter: (v: number) => `${v}°C`
  //         },
  //         detail: {
  //           valueAnimation: true,
  //           fontSize: 25,
  //           color: this.fontColor,
  //           offsetCenter: [0, '60%'],
  //           formatter: (v: number) => `${v}°C`
  //         },
  //         data: [{ value }]
  //       }
  //     ],
  //     label,
  //     color: this.fontColor,
  //   };
  // }

private createGaugeOption(value: number, label: string) {
  this.fontColor = this.isdark ? '#fff' : '#000';
  if(label != 'No Data') {
  return {
    graphic: [
      {
        type: 'text',
        left: '30%',
        top: 10,
      bounding: 'raw',
        style: {
          text: `${label} - ${value}°C`,
          fill: this.fontColor,
          font: 'bold 18px sans-serif',
        }
      }
    ],
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        top: 50,
        center: ['50%', '85%'], // move gauge down
        radius: '100%',
        min: 0,
        max: 100,
        splitNumber: 10,
        axisLine: {
          lineStyle: {
            width: 15,
            color: [
              [0.3, '#00E396'],
              [0.7, '#FEB019'],
              [1, '#c23531']
            ]
          }
        },
        pointer: {
          itemStyle: {
            color: '#fff'
          },
          width: 8,
          length: '60%'
        },
        progress: {
          show: true,
          width: 15
        },
        axisTick: {
          distance: -30,
          length: 8,
          lineStyle: {
            color: '#fff',
            width: 1
          }
        },
        splitLine: {
          distance: -32,
          length: 15,
          lineStyle: {
            color: '#fff',
            width: 2
          }
        },
        axisLabel: {
          distance: -40,
          color: this.fontColor,
          fontSize: 12,
          formatter: (v: number) => `${v}°C`
        },
        detail: {
          show: false // Hides value at bottom
        },
        data: [{ value }]
      }
    ]
  };
}else{
  return {
    graphic: [
      {
        type: 'text',
        left: '40%',
        top: 10,
        bounding: 'raw',
        style: {
          text: `${label} - ${value}°C`,
          fill: this.fontColor,
          font: 'bold 18px sans-serif',
        }
      }
    ],
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        top: 100,
        center: ['50%', '85%'], // move gauge down
        radius: '100%',
        min: 0,
        max: 100,
        splitNumber: 10,
        axisLine: {
          lineStyle: {
            width: 15,
            color: [
              [0.3, '#00E396'],
              [0.7, '#FEB019'],
              [1, '#c23531']
            ]
          }
        },
        pointer: {
          itemStyle: {
            color: '#fff'
          },
          width: 8,
          length: '60%'
        },
        progress: {
          show: true,
          width: 15
        },
        axisTick: {
          distance: -30,
          length: 8,
          lineStyle: {
            color: '#fff',
            width: 1
          }
        },
        splitLine: {
          distance: -32,
          length: 15,
          lineStyle: {
            color: '#fff',
            width: 2
          }
        },
        axisLabel: {
          distance: -40,
          color: this.fontColor,
          fontSize: 12,
          formatter: (v: number) => `${v}°C`
        },
        detail: {
          show: false // Hides value at bottom
        },
        data: [{ value }]
      }
    ]
  };
}
}



  async printChart(ID, interval, report) {
    console.log(ID, interval, report)
    let name = LocalS.getInstanceName()
    let customer = this.customerName
    // let customerName=LocalS.getCustomerName()
    var today = new Date();
    let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
    let printContents, popupWin;
    let id = '#' + ID
    await html2canvas(document.querySelector(`${id}`)).then(canvas => {
      printContents = canvas.toDataURL("image/jpeg", 0.5)
      popupWin = window.open('', '_blank', 'top=0,left=0,height=100%,width=auto');
      popupWin.document.open();
      if (interval != 'custom') {
        popupWin.document.write(`
          <html>
            <head>
              <h1><title>${name + "__" + ID + "__" + today}</title></h1>
              <img src="assets/images/fatpipelogo.png">
              <p>Report Name: ${report}<p>
              <p> Customer Name: ${customer}</p>
              <p> Site Name: ${name}<p>
              <p>Period: Last ${interval}<p>
              <p>Report Generated Date: ${date}<p>
              <style>
              h1{visibility:hidden};
              p{margin:0 auto}
              </style>
            </head>
        <body onload="window.print();window.close()"><div><img src=${printContents}></div></body>
          </html>`
        );
      }
      //  else {
      //   // let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
      //   // let endTime = formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
      //   popupWin.document.write(`
      //    <html>
      //      <head>
      //        <h1><title>${name + "__" + ID + "__" + today}</title></h1>
      //        <img src="assets/images/fatpipelogo.png">
      //        <p>Report Name: ${report}<p>
      //        <p> Customer Name: ${customer}</p>
      //        <p> Site Name: ${name}<p>
      //        <p>Period: ${startTime} - ${endTime}<p>
      //        <p>Report Generated Date: ${date}<p>
      //        <style>
      //        h1{visibility:hidden};
      //        p{margin:0 auto}
      //        </style>
      //      </head>
      //  <body onload="window.print();window.close()"><div><img src=${printContents}></div></body>
      //    </html>`
      //   );
      // }
      popupWin.document.close();
    });
  }

  async pdfChart(ID, interval, report) {
    let name = LocalS.getInstanceName()
    let customer = this.customerName
    let today = new Date();
    let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
    let id = '#' + ID
    await html2canvas(document.querySelector(`${id}`)).then(canvas => {
      const contentDataURL = canvas.toDataURL('image/png')
      let pdf = new jsPDF('p', 'mm', 'a4');
      var width = pdf.internal.pageSize.getWidth();
      var height = canvas.height * width / canvas.width;
      var customername = ("Customer Name: " + customer)
      var devicename = ("Site Name: " + name)
      var currentDate = ("Report Generated Date: " + date.toString())
      if (interval != 'custom') {
        var period = ("Period: " + 'Last ' + interval)
      }
      // else {
      //   let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
      //   let endTime = formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
      //   var period = ("Period: " + startTime + "-" + endTime)
      // }
      var id = ("Report Name: " + report)
      var img = new Image()
      img.src = 'assets/images/fatpipelogo.png'
      pdf.addImage(img, 'png', 5, 5, 30, 20)
      pdf.text(id, 5, 30);
      pdf.text(customername, 5, 40);
      pdf.text(devicename, 5, 50);
      pdf.text(period, 5, 60);
      pdf.text(currentDate, 5, 70);
      // pdf.text("Date : " + today)
      pdf.addImage(contentDataURL, 'png', 0, 80, width, height);
      pdf.save(name + "__" + ID + '__' + today + '.pdf')
    });
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
