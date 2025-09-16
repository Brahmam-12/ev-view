import { Component, AfterViewInit, OnDestroy } from '@angular/core';

import { interval } from 'rxjs';

import { AnalyticsService } from '../../analytics/analytics.service';

import { NbThemeService } from '@nebular/theme';

import { InboundStats } from './inboundStats';

import { OutboundStats } from './outboundStats';

import { PacketLossStats } from './packetLossStats';

import { JitterStats } from './jitterStats';

import { LatencyStats } from './latencyStats';

import { IfaceStatus } from './ifaceStatus';

import { ispUptimeStats } from './ispUptimeStats';

import { IfaceDiagStats } from './ifaceDiagStats';

import { AHStats } from './ahStats';

import { ESPStats } from './espStats';

import { GREStats } from './greStats';

import { ICMPStats } from './icmpStats';

import { TCPStats } from './tcpStats';

import { UDPStats } from './udpStats';

import { IfaceStats } from './ifaceStats';

import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../../analytics/deviceTimePeriods';

import { formatDate } from '@angular/common';
import { LocalS } from 'app/auth/utils/Locstorage';
import { CustomerName } from 'app/pages/details-pages/customerData';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
const htmlToPdfmake = require("html-to-pdfmake");
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;


@Component({

  selector: 'interface',

  templateUrl: './interface.component.html',

  styleUrls: ['./interface.component.scss'],
  providers:[LocalS]

})

export class InterfaceComponent implements AfterViewInit, OnDestroy {

  colorPalette = ['#37A2DA', '#67E0E3', '#71df9e', '#9FE6B8', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#32C5E9', '#FFDB5C'];

  selectedDevice = "";

  timeIntervals = timePeriods3;

  selectedItem = this.timeIntervals[0].value;

  selectedItem2 = this.timeIntervals[0].value;

  selectedItem3 = this.timeIntervals[0].value;

  selectedItem4 = this.timeIntervals[0].value;

  selectedItem5 = this.timeIntervals[0].value;

  selectedItem7 = this.timeIntervals[0].value;
  timeFormat:any
  time:any;
  
  selectedItem10 = this.timeIntervals[0].value;

  selectedItem11 = this.timeIntervals[0].value;

  selectedItem12 = this.timeIntervals[0].value;

  selectedItem13 = this.timeIntervals[0].value;

  selectedItem14 = this.timeIntervals[0].value;

  selectedItem15 = this.timeIntervals[0].value;

  selectedItem16 = this.timeIntervals[0].value;

  lineUpChart: any;

  lineDownChart: any;

  pktLossChart: any;

  jitterChart: any;

  latencyChart: any;

  tcpChart: any;

  udpChart: any;

  espChart: any;

  greChart: any;

  icmpChart: any;

  ahChart: any;

  ifaceChart: any;


customerName :any;
  theme: any;
  sub: any;

  themeSub: any;

  refresh: any;

  inboundData = [];

  outboundData = [];

  packetLossData = [];

  latencyData = [];

  jitterData = [];

  interfaces = [];

  ispEntries = [];

  ifaceDiagData = [];

  tcpData = [];

  udpData = [];

  espData = [];

  greData = [];

  icmpData = [];

  ahData = [];

  ifaceData = [];

  lineUpOption: any;

  lineDownOption: any;

  pktLossOption: any;

  jitterOption: any;

  latencyOption: any;

  tcpOption: any;

  udpOption: any;

  espOption: any;

  greOption: any;

  icmpOption: any;

  ahOption: any;

  ifaceOption: any;

  themeOption: any;

  loading = false;

  loading2 = false;

  loading3 = false;

  loading4 = false;

  loading5 = false;

  loading6 = false;

  loading7 = false;

  loading8 = false;

  loading10 = false;

  loading11 = false;

  loading12 = false;

  loading13 = false;

  loading14 = false;

  loading15 = false;

  loading16 = false;

  isDark = false;

  loadingOpts = {

    text: 'loading',

    color: this.colorPalette[0],

    textColor: '#000',

    maskColor: 'rgba(255, 255, 255, 0.8)',

    zlevel: 0

  };



  baseOptions = {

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

          name: "download",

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

    series: {

      data: this.inboundData,

      type: 'line'

    },

  };



  baseOptions2 = {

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

          result += item.marker + item.seriesName + ": " + item.value[1] + "ms</br>";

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

          name: "download",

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

      name: 'ms',

      nameLocation: 'center',

      nameRotate: 90,

      nameGap: 30,

    },

    series: [{

      data: this.latencyData,

      type: 'line'

    }],

  };



  baseOptions3 = {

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

          result += item.marker + item.seriesName + ": " + item.value[1] + "</br>";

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

          name: "Interface Sessions",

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

    },

    series: [{

      data: this.latencyData,

      type: 'line'

    }],

  };



  baseOptions4 = {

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

          let status = "DOWN";

          if (item.value[1] == 1) {

            status = "UP";

          } else if (item.value[1] == 0.5) {

            status = "UNKNOWN";

          }

          result += item.marker + item.seriesName + ": " + status + "</br>";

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

          name: "Interface Status",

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

      //name: "Status",

      //nameLocation: "end",

      //nameGap: 5,

      type: 'value',

      minInterval: 0.5,

      axisLabel: {

        formatter: function (val) {

          if (val == 1) {

            return "UP";

          } else if (val == 0) {

            return "DOWN";

          } else if (val == 0.5) {

            return "UNKNOWN";

          } else {

            return "";

          }

        }

      },

      min: -0.3,

      max: 1.3,

    },

    series: {

      data: this.ifaceData,

      type: 'line'

    },

  };



  options = this.baseOptions;



  options2 = this.baseOptions2;



  options3 = this.baseOptions3;



  options4 = this.baseOptions4;



  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService,private local:LocalS) {
     this.getTheme();
   }
  getTheme() {
    this.theme = LocalS.getCurrentTheme();
    return this.theme;
  }


  ngAfterViewInit() {
    //this.getTimePeriod()
    this.timeFormat = LocalS.getCurrentTime();
    this.timeIntervals = timePeriods3;
      const AppTime = LocalS.getInterfaceTimePeriod(); // e.g., "15 minutes"
      this.selectedItem = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;

      this.selectedItem10 = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;
      this.selectedItem2 = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;
      this.selectedItem3 = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;
      this.selectedItem4 = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;
      this.selectedItem5 = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;
      this.selectedItem7 = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;
      this.selectedItem11 = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;
      this.selectedItem12 = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;
      this.selectedItem13 = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;
      this.selectedItem14 = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;
      this.selectedItem15 = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;
      this.selectedItem16 = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;

    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.reloadCurrentPage()
      }
    })
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {

      if (value != null) {

        this.selectedDevice = value;

        this.getInterfaceStatus();

        this.getDiagnostics();

        this.getInbound(this.selectedItem);

        this.getOutbound(this.selectedItem2);

        this.getPktLoss(this.selectedItem3);

        this.getJitter(this.selectedItem4);

        this.getLatency(this.selectedItem5);

        this.getTCP(this.selectedItem10);

        this.getUDP(this.selectedItem11);

        this.getESP(this.selectedItem12);

        this.getGRE(this.selectedItem13);

        this.getICMP(this.selectedItem14);

        this.getAH(this.selectedItem15);

        this.getIface(this.selectedItem16);

        this.getISPUptime(this.selectedItem7);
        this.getCustomerName()

      }

    });



    this.refresh = interval(20000).subscribe(x => {

      this.getInterfaceStatus();

      this.getDiagnostics();

    });



    this.themeSub = this.themeService.getJsTheme().subscribe(config => {

      const echartColors: any = config.variables.echarts;



      if (config.name == "dark") {

        this.isDark = true;

        this.loadingOpts.textColor = '#fff';

        this.loadingOpts.maskColor = 'rgba(0, 0, 0, 0.5)';

      } else {

        this.isDark = false;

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



      if (typeof this.lineDownChart != 'undefined') {

        this.lineDownChart.setOption(this.themeOption);

      } else {

        setTimeout(() => { this.lineDownChart.setOption(this.themeOption); }, 1000);

      }

      if (typeof this.lineUpChart != 'undefined') {

        this.lineUpChart.setOption(this.themeOption);

      } else {

        setTimeout(() => { this.lineUpChart.setOption(this.themeOption); }, 1000);

      }

      if (typeof this.pktLossChart != 'undefined') {

        this.pktLossChart.setOption(this.themeOption);

      } else {

        setTimeout(() => { this.pktLossChart.setOption(this.themeOption); }, 1000);

      }

      if (typeof this.jitterChart != 'undefined') {

        this.jitterChart.setOption(this.themeOption);

      } else {

        setTimeout(() => { this.jitterChart.setOption(this.themeOption); }, 1000);

      }

      if (typeof this.latencyChart != 'undefined') {

        this.latencyChart.setOption(this.themeOption);

      } else {

        setTimeout(() => { this.latencyChart.setOption(this.themeOption); }, 1000);

      }

      if (typeof this.tcpChart != 'undefined') {

        this.tcpChart.setOption(this.themeOption);

      } else {

        setTimeout(() => { this.tcpChart.setOption(this.themeOption); }, 1000);

      }

      if (typeof this.udpChart != 'undefined') {

        this.udpChart.setOption(this.themeOption);

      } else {

        setTimeout(() => { this.udpChart.setOption(this.themeOption); }, 1000);

      }

      if (typeof this.espChart != 'undefined') {

        this.espChart.setOption(this.themeOption);

      } else {

        setTimeout(() => { this.espChart.setOption(this.themeOption); }, 1000);

      }

      if (typeof this.greChart != 'undefined') {

        this.greChart.setOption(this.themeOption);

      } else {

        setTimeout(() => { this.greChart.setOption(this.themeOption); }, 1000);

      }

      if (typeof this.icmpChart != 'undefined') {

        this.icmpChart.setOption(this.themeOption);

      } else {

        setTimeout(() => { this.icmpChart.setOption(this.themeOption); }, 1000);

      }

      if (typeof this.ahChart != 'undefined') {

        this.ahChart.setOption(this.themeOption);

      } else {

        setTimeout(() => { this.ahChart.setOption(this.themeOption); }, 1000);

      }

      if (typeof this.ifaceChart != 'undefined') {

        this.ifaceChart.setOption(this.themeOption);

      } else {

        setTimeout(() => { this.ifaceChart.setOption(this.themeOption); }, 1000);

      }

    });

  }

  getTimePeriod(){
    this.analyticsService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
       this.selectedItem = this.timeIntervals[0].value;
       this.selectedItem2 = this.timeIntervals[0].value;
       this.selectedItem3 = this.timeIntervals[0].value;
       this.selectedItem4 = this.timeIntervals[0].value;
       this.selectedItem5 = this.timeIntervals[0].value;
       this.selectedItem10 = this.timeIntervals[0].value;
       this.selectedItem7 = this.timeIntervals[0].value;
       this.selectedItem11 = this.timeIntervals[0].value;
       this.selectedItem12 = this.timeIntervals[0].value;
       this.selectedItem13 = this.timeIntervals[0].value;
       this.selectedItem14 = this.timeIntervals[0].value;
       this.selectedItem15 = this.timeIntervals[0].value;
       this.selectedItem16 = this.timeIntervals[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedItem = this.timeIntervals[0].value;
       this.selectedItem2 = this.timeIntervals[0].value;
       this.selectedItem3 = this.timeIntervals[0].value;
       this.selectedItem4 = this.timeIntervals[0].value;
       this.selectedItem5 = this.timeIntervals[0].value;
       this.selectedItem10 = this.timeIntervals[0].value;
       this.selectedItem7 = this.timeIntervals[0].value;
       this.selectedItem11 = this.timeIntervals[0].value;
       this.selectedItem12 = this.timeIntervals[0].value;
       this.selectedItem13 = this.timeIntervals[0].value;
       this.selectedItem14 = this.timeIntervals[0].value;
       this.selectedItem15 = this.timeIntervals[0].value;
       this.selectedItem16 = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedItem = this.timeIntervals[0].value;
        this.selectedItem2 = this.timeIntervals[0].value;
        this.selectedItem3 = this.timeIntervals[0].value;
        this.selectedItem4 = this.timeIntervals[0].value;
        this.selectedItem5 = this.timeIntervals[0].value;
        this.selectedItem10 = this.timeIntervals[0].value;
        this.selectedItem7 = this.timeIntervals[0].value;
        this.selectedItem11 = this.timeIntervals[0].value;
        this.selectedItem12 = this.timeIntervals[0].value;
        this.selectedItem13 = this.timeIntervals[0].value;
        this.selectedItem14 = this.timeIntervals[0].value;
        this.selectedItem15 = this.timeIntervals[0].value;
        this.selectedItem16 = this.timeIntervals[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.selectedItem = this.timeIntervals[0].value;
        this.selectedItem2 = this.timeIntervals[0].value;
        this.selectedItem3 = this.timeIntervals[0].value;
        this.selectedItem4 = this.timeIntervals[0].value;
        this.selectedItem5 = this.timeIntervals[0].value;
        this.selectedItem10 = this.timeIntervals[0].value;
        this.selectedItem7 = this.timeIntervals[0].value;
        this.selectedItem11 = this.timeIntervals[0].value;
        this.selectedItem12 = this.timeIntervals[0].value;
        this.selectedItem13 = this.timeIntervals[0].value;
        this.selectedItem14 = this.timeIntervals[0].value;
        this.selectedItem15 = this.timeIntervals[0].value;
        this.selectedItem16 = this.timeIntervals[0].value;
       }
      }
    })
   }


  onLineDownChartInit(e: any) {

    this.lineDownChart = e;

  }



  onLineUpChartInit(e: any) {

    this.lineUpChart = e;

  }



  onPktLossChartInit(e: any) {

    this.pktLossChart = e;

  }



  onJitterChartInit(e: any) {

    this.jitterChart = e;

  }



  onLatencyChartInit(e: any) {

    this.latencyChart = e;

  }



  onTCPChartInit(e: any) {

    this.tcpChart = e;

  }



  onUDPChartInit(e: any) {

    this.udpChart = e;

  }



  onESPChartInit(e: any) {

    this.espChart = e;

  }



  onGREChartInit(e: any) {

    this.greChart = e;

  }



  onICMPChartInit(e: any) {

    this.icmpChart = e;

  }



  onAHChartInit(e: any) {

    this.ahChart = e;

  }



  onIfaceChartInit(e: any) {

    this.ifaceChart = e;

  }



  updateSelectedTime(interval) {

    this.selectedItem = interval;

    if (this.selectedItem != "custom") {
      LocalS.saveInterfaceTimePeriod(interval);
      //this.getData(this.selectedItem);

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



  getInbound(interval) {
    if (interval != "custom") {
      LocalS.saveInterfaceTimePeriod(interval);
    }
    this.inboundData = [];

    if (this.lineDownChart) {

      this.lineDownChart.setOption(this.baseOptions, true);

      this.lineDownChart.setOption(this.themeOption);

    }

    this.loading = true;

    this.analyticsService.getInboundStats(interval).subscribe((data: InboundStats[]) => {

      let tempData = {};

      let legend = [];

      if (data.length != 0) {

        data.forEach(result => {
          let date2 = this.local.time_format(result.time,this.timeFormat)


          try {

            tempData[result.wan_interface].push([date2, result.in_percent]);

          } catch {

            tempData[result.wan_interface] = [];

            tempData[result.wan_interface].push([date2, result.in_percent]);

          }

        });



        let sample = "";



        if (interval != "1 hours" && interval != "3 hours") {

          sample = "max";

        }



        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.inboundData.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });
        });



        this.lineDownOption = {

          color: this.colorPalette, legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.inboundData

        };

      } else {

        let date3 = new Date().getTime();

        this.lineDownOption = {

          color: this.colorPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 },

          series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]

        };

      }



      this.loading = false;

    });

  }



  getOutbound(interval) {
    if (interval != "custom") {
      LocalS.saveInterfaceTimePeriod(interval);
    }
    this.outboundData = [];

    if (this.lineUpChart) {

      this.lineUpChart.setOption(this.baseOptions, true);

      this.lineUpChart.setOption(this.themeOption);

    }

    this.loading2 = true;

    this.analyticsService.getOutboundStats(interval).subscribe((data: OutboundStats[]) => {

      let tempData = {};

      let legend = [];

      if (data.length != 0) {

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
          legend.push(interface_label_name);
          this.outboundData.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });
        });



        this.lineUpOption = {

          color: this.colorPalette, legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.outboundData

        };

      } else {

        let date3 = new Date().getTime();

        this.lineUpOption = {

          color: this.colorPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 },

          series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]

        };

      }

      this.loading2 = false;

    });

  }



  getPktLoss(interval) {
    if (interval != "custom") {
      LocalS.saveInterfaceTimePeriod(interval);
    }
    this.packetLossData = [];

    if (this.pktLossChart) {

      this.pktLossChart.setOption(this.baseOptions, true);

      this.pktLossChart.setOption(this.themeOption);

    }

    this.loading3 = true;

    this.analyticsService.getPacketLossStats(interval).subscribe((data: PacketLossStats[]) => {

      let tempData = {};

      let legend = [];

      if (data.length != 0) {

        data.forEach(result => {

         let date2 =this.local.time_format(result.time,this.timeFormat)

          try {

            tempData[result.wan_interface].push([date2, result.packet_loss]);

          } catch {

            tempData[result.wan_interface] = [];

            tempData[result.wan_interface].push([date2, result.packet_loss]);

          }

        });



        let sample = "";



        if (interval != "1 hours" && interval != "3 hours") {

          sample = "max";

        }



        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.packetLossData.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });

        });



        this.pktLossOption = {

          color: this.colorPalette, legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.packetLossData

        };

      } else {

        let date3 = new Date().getTime();

        this.pktLossOption = {

          color: this.colorPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 },

          series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]

        };

      }



      this.loading3 = false;

    });

  }



  getJitter(interval) {
    if (interval != "custom") {
      LocalS.saveInterfaceTimePeriod(interval);
    }
    this.jitterData = [];

    if (this.jitterChart) {

      this.jitterChart.setOption(this.baseOptions2, true);

      this.jitterChart.setOption(this.themeOption);

    }

    this.loading4 = true;

    this.analyticsService.getJitterStats(interval).subscribe((data: JitterStats[]) => {

      let tempData = {};

      let legend = [];

      if (data.length != 0) {

        data.forEach(result => {

          let date2 = this.local.time_format(result.time,this.timeFormat)

          try {

            tempData[result.wan_interface].push([date2, result.jitter]);

          } catch {

            tempData[result.wan_interface] = [];

            tempData[result.wan_interface].push([date2, result.jitter]);

          }

        });



        let sample = "";



        if (interval != "1 hours" && interval != "3 hours") {

          sample = "max";

        }



        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.jitterData.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });
        });



        this.jitterOption = {

          color: this.colorPalette, legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.jitterData

        };



      } else {

        let date3 = new Date().getTime();

        this.jitterOption = {

          color: this.colorPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 },

          series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]

        };

      }



      this.loading4 = false;

    });

  }



  getLatency(interval) {
    if (interval != "custom") {
      LocalS.saveInterfaceTimePeriod(interval);
    }
    this.latencyData = [];

    if (this.latencyChart) {

      this.latencyChart.setOption(this.baseOptions2, true);

      this.latencyChart.setOption(this.themeOption);

    }

    this.loading5 = true;

    this.analyticsService.getLatencyStats(interval).subscribe((data: LatencyStats[]) => {

      let tempData = {};

      let legend = [];

      if (data.length != 0) {

        data.forEach(result => {

          let date2 = this.local.time_format(result.time,this.timeFormat)

          try {

            tempData[result.wan_interface].push([date2, result.latency]);

          } catch {

            tempData[result.wan_interface] = [];

            tempData[result.wan_interface].push([date2, result.latency]);

          }

        });



        let sample = "";



        if (interval != "1 hours" && interval != "3 hours") {

          sample = "max";

        }



        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.latencyData.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });
        });



        this.latencyOption = {

          color: this.colorPalette, legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.latencyData

        };

      } else {

        let date3 = new Date().getTime();

        this.latencyOption = {

          color: this.colorPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 },

          series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]

        };

      }

      this.loading5 = false;

    });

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


  getTCP(interval) {
    if (interval != "custom") {
      LocalS.saveInterfaceTimePeriod(interval);
    }
    this.tcpData = [];

    if (this.tcpChart) {

      this.tcpChart.setOption(this.baseOptions3, true);

      this.tcpChart.setOption(this.themeOption);

    }

    this.loading10 = true;

    this.analyticsService.getTCPStats(interval).subscribe((data: TCPStats[]) => {

      let tempData = {};

      let legend = [];

      if (data.length != 0) {

        data.forEach(result => {

          let date2 = this.local.time_format(result.time,this.timeFormat)


          try {

            tempData[result.wan_interface].push([date2, result.tcp_count]);

          } catch {

            tempData[result.wan_interface] = [];

            tempData[result.wan_interface].push([date2, result.tcp_count]);

          }

        });



        let sample = "";



        if (interval != "1 hours" && interval != "3 hours") {

          sample = "max";

        }



        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.tcpData.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });
        });



        this.tcpOption = {

          color: this.colorPalette, legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.tcpData

        };

      } else {

        let date3 = new Date().getTime();

        this.tcpOption = {

          color: this.colorPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 },

          series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]

        };

      }

      this.loading10 = false;

    });

  }



  getUDP(interval) {
    if (interval != "custom") {
      LocalS.saveInterfaceTimePeriod(interval);
    }
    this.udpData = [];

    if (this.udpChart) {

      this.udpChart.setOption(this.baseOptions3, true);

      this.udpChart.setOption(this.themeOption);

    }

    this.loading11 = true;

    this.analyticsService.getUDPStats(interval).subscribe((data: UDPStats[]) => {

      let tempData = {};

      let legend = [];

      if (data.length != 0) {

        data.forEach(result => {

          let date2 = this.local.time_format(result.time,this.timeFormat)

          try {

            tempData[result.wan_interface].push([date2, result.udp_count]);

          } catch {

            tempData[result.wan_interface] = [];

            tempData[result.wan_interface].push([date2, result.udp_count]);

          }

        });



        let sample = "";



        if (interval != "1 hours" && interval != "3 hours") {

          sample = "max";

        }



        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.udpData.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });
        });



        this.udpOption = {

          color: this.colorPalette, legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.udpData

        };

      } else {

        let date3 = new Date().getTime();

        this.udpOption = {

          color: this.colorPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 },

          series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]

        };

      }

      this.loading11 = false;

    });

  }



  getESP(interval) {
    if (interval != "custom") {
      LocalS.saveInterfaceTimePeriod(interval);
    }
    this.espData = [];

    if (this.espChart) {

      this.espChart.setOption(this.baseOptions3, true);

      this.espChart.setOption(this.themeOption);

    }

    this.loading12 = true;

    this.analyticsService.getESPStats(interval).subscribe((data: ESPStats[]) => {

      let tempData = {};

      let legend = [];

      if (data.length != 0) {

        data.forEach(result => {

          let date2 = this.local.time_format(result.time,this.timeFormat)


          try {

            tempData[result.wan_interface].push([date2, result.esp_count]);

          } catch {

            tempData[result.wan_interface] = [];

            tempData[result.wan_interface].push([date2, result.esp_count]);

          }

        });



        let sample = "";



        if (interval != "1 hours" && interval != "3 hours") {

          sample = "max";

        }



        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.espData.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });
        });



        this.espOption = {

          color: this.colorPalette, legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.espData

        };

      } else {

        let date3 = new Date().getTime();

        this.espOption = {

          color: this.colorPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 },

          series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]

        };

      }

      this.loading12 = false;

    });

  }



  getGRE(interval) {
    if (interval != "custom") {
      LocalS.saveInterfaceTimePeriod(interval);
    }
    this.greData = [];

    if (this.greChart) {

      this.greChart.setOption(this.baseOptions3, true);

      this.greChart.setOption(this.themeOption);

    }

    this.loading13 = true;

    this.analyticsService.getGREStats(interval).subscribe((data: GREStats[]) => {

      let tempData = {};

      let legend = [];

      if (data.length != 0) {

        data.forEach(result => {

          let date2 = this.local.time_format(result.time,this.timeFormat)

          try {

            tempData[result.wan_interface].push([date2, result.gre_count]);

          } catch {

            tempData[result.wan_interface] = [];

            tempData[result.wan_interface].push([date2, result.gre_count]);

          }

        });



        let sample = "";



        if (interval != "1 hours" && interval != "3 hours") {

          sample = "max";

        }



        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.greData.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });
        });



        this.greOption = {

          color: this.colorPalette, legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.greData

        };

      } else {

        let date3 = new Date().getTime();

        this.greOption = {

          color: this.colorPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 },

          series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]

        };

      }

      this.loading13 = false;

    });

  }



  getICMP(interval) {
    if (interval != "custom") {
      LocalS.saveInterfaceTimePeriod(interval);
    }
    this.icmpData = [];

    if (this.icmpChart) {

      this.icmpChart.setOption(this.baseOptions3, true);

      this.icmpChart.setOption(this.themeOption);

    }

    this.loading14 = true;

    this.analyticsService.getICMPStats(interval).subscribe((data: ICMPStats[]) => {

      let tempData = {};

      let legend = [];

      if (data.length != 0) {

        data.forEach(result => {

          let date2 =this.local.time_format(result.time,this.timeFormat)

          try {

            tempData[result.wan_interface].push([date2, result.icmp_count]);

          } catch {

            tempData[result.wan_interface] = [];

            tempData[result.wan_interface].push([date2, result.icmp_count]);

          }

        });



        let sample = "";



        if (interval != "1 hours" && interval != "3 hours") {

          sample = "max";

        }



        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.icmpData.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });
        });



        this.icmpOption = {

          color: this.colorPalette, legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.icmpData

        };

      } else {

        let date3 = new Date().getTime();

        this.icmpOption = {

          color: this.colorPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 },

          series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]

        };

      }

      this.loading14 = false;

    });

  }



  getAH(interval) {
    if (interval != "custom") {
      LocalS.saveInterfaceTimePeriod(interval);
    }
    this.ahData = [];

    if (this.ahChart) {

      this.ahChart.setOption(this.baseOptions3, true);

      this.ahChart.setOption(this.themeOption);

    }

    this.loading15 = true;

    this.analyticsService.getAHStats(interval).subscribe((data: AHStats[]) => {

      let tempData = {};

      let legend = [];

      if (data.length != 0) {

        data.forEach(result => {

          let date2 = this.local.time_format(result.time,this.timeFormat)

          try {

            tempData[result.wan_interface].push([date2, result.ah_count]);

          } catch {

            tempData[result.wan_interface] = [];

            tempData[result.wan_interface].push([date2, result.ah_count]);

          }

        });



        let sample = "";



        if (interval != "1 hours" && interval != "3 hours") {

          sample = "max";

        }



        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.ahData.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });
        });



        this.ahOption = {

          color: this.colorPalette, legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.ahData

        };

      } else {

        let date3 = new Date().getTime();

        this.ahOption = {

          color: this.colorPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 },

          series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]

        };

      }

      this.loading15 = false;

    });

  }



  getISPUptime(interval) {
    if (interval != "custom") {
      LocalS.saveInterfaceTimePeriod(interval);
    }
    this.ispEntries = [];

    this.loading7 = true;

    this.analyticsService.getISPUptime(interval).subscribe((data: ispUptimeStats[]) => {

      if (data.length != 0) {

        data.forEach(result => {

          if (Number(result.uptime) > 0) {

            let total = Number(result.uptime) + Number(result.downtime);

            let percent = (Number(result.uptime) / total) * 100;

            let status = 'success';

            if (percent <= 40) {

              status = 'danger';

            } else if (percent <= 80) {

              status = 'warning';

            }



            this.ispEntries.push({ name: result.isp_name, uptime: percent, status: status });

          } else {

            this.ispEntries.push({ name: result.isp_name, uptime: 0, status: 'danger' });

          }

        });

      } else {

        this.ispEntries = [{ name: "No Data", uptime: 0, status: "danger" }];

      }



      this.loading7 = false;

    });

  }



  getInterfaceStatus() {
    if (this.selectedItem != "custom") {
      LocalS.saveInterfaceTimePeriod(this.selectedItem);
    }
    this.interfaces = [];

    this.loading6 = true;

    this.analyticsService.getInterfaceStatus("5 minutes").subscribe((data: IfaceStatus[]) => {

      if (data.length != 0) {

        data.forEach(result => {
          let interface_label_name=(Number(result.wan_interface) - 1) >20?"VWAN" + (Number(result.wan_interface) - 21):"WAN" + (Number(result.wan_interface) - 1);
          let wanInterface = interface_label_name;

          let isRouterUp = false;

          let isInternetUp = false;

          let isISPUp = false;



          if (result.router_up)

            isRouterUp = true;

          if (result.internet_up)

            isInternetUp = true;

          if (result.isp_up)

            isISPUp = true;



          this.interfaces.push({

            wan: wanInterface, ispName: result.isp_name, router: isRouterUp, internet: isInternetUp, isp: isISPUp, in: result.in_percent,

            out: result.out_percent, tcp: result.tcp_count, udp: result.udp_count, esp: result.esp_count, gre: result.gre_count

          });

        });

      } else {

        this.interfaces = [{ ispName: "No Data", wan: "-", router: false, internet: false, isp: false, in: "-", out: "-", tcp: "-", udp: "-", esp: "-", gre: "-" }];

      }

      this.loading6 = false;

    });

  }



  getDiagnostics() {
    if (this.selectedItem != "custom") {
      LocalS.saveInterfaceTimePeriod(this.selectedItem);
    }
    this.ifaceDiagData = [];

    this.loading8 = true;

    this.analyticsService.getIfaceDiagStats("5 minutes").subscribe((data: IfaceDiagStats[]) => {

      let tempData = {};

      if (data.length != 0) {

        data.forEach(result => {

          if (result.name != "LAN1") {

            if (result.info_type == 0) {

              let percent = Number(result.up_percent)

              let status = 'success';

              if (percent <= 40) {

                status = 'danger';

              } else if (percent <= 80) {

                status = 'warning';

              }



              let uptimestr, days, hrs, mins, daystr, hrstr, minstr;

              days = Math.floor(Number(result.uptime_in_sec) / 86400);

              hrs = Math.floor((Number(result.uptime_in_sec) % 86400) / 3600);

              mins = Math.floor(((Number(result.uptime_in_sec) % 86400) % 3600) / 60);

              if (days > 1) daystr = "Days"; else daystr = "Day";

              if (hrs > 1) hrstr = "Hours"; else hrstr = "Hour";

              if (mins > 1) minstr = "Minutes"; else minstr = "Minute";

              uptimestr = days + " " + daystr + " " + hrs + " " + hrstr + " " + mins + " " + minstr;



              let downtimestr;

              days = Math.floor(Number(result.downtime_in_sec) / 86400);

              hrs = Math.floor((Number(result.downtime_in_sec) % 86400) / 3600);

              mins = Math.floor(((Number(result.downtime_in_sec) % 86400) % 3600) / 60);

              if (days > 1) daystr = "Days"; else daystr = "Day";

              if (hrs > 1) hrstr = "Hours"; else hrstr = "Hour";

              if (mins > 1) minstr = "Minutes"; else minstr = "Minute";

              downtimestr = days + " " + daystr + " " + hrs + " " + hrstr + " " + mins + " " + minstr;



              tempData[result.name] = {

                name: result.name, up_percent: percent, status: status, uptime: uptimestr, downtime: downtimestr,

                rx_packet_count: result.packet_count, rx_err_count: result.err_count, rx_drop_count: result.drop_count

              };

            } else {

              tempData[result.name].tx_packet_count = result.packet_count;

              tempData[result.name].tx_err_count = result.err_count;

              tempData[result.name].tx_drop_count = result.drop_count;

            }

          }



        });



        Object.keys(tempData).forEach(key => {

          this.ifaceDiagData.push(tempData[key]);

        });

      } else {

        this.ifaceDiagData = [{

          name: "No Data", up_percent: 0, status: "danger", uptime: "-", downtime: "-", rx_packet_count: "-",

          rx_err_count: "-", rx_drop_count: "-", tx_packet_count: "-", tx_err_count: "-", tx_drop_count: "-"

        }];

      }



      this.loading8 = false;

    });

  }

  reloadCurrentPage(){
    window.location.reload()
  }


  getIface(interval) {

    this.ifaceData = [];

    if (this.ifaceChart) {

      this.ifaceChart.setOption(this.baseOptions4, true);

      this.ifaceChart.setOption(this.themeOption);

    }

    this.loading16 = true;

    this.analyticsService.getIfaceStats(interval).subscribe((data: IfaceStats[]) => {

      if (data.length > 0) {

        let tempData = {};

        let legend = [];

        data.forEach(result => {
          let date2 = this.local.time_format(result.time,this.timeFormat)
          let interface_label_name=(Number(result.wan_interface) - 1) >20?"VWAN" + (Number(result.wan_interface) - 21):"WAN" + (Number(result.wan_interface) - 1);
          let wan_int = interface_label_name.toString() + " - " + result.isp_name;



          try {

            tempData[wan_int].push([date2, result.status]);

          } catch {

            tempData[wan_int] = [];

            tempData[wan_int].push([date2, result.status]);

          }

        });



        let sample = "";



        if (interval != "1 hours" && interval != "3 hours") {

          sample = "min";

        }



        Object.keys(tempData).forEach(key => {

          legend.push(key);

          this.ifaceData.push({ name: key, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });

        });

        this.ifaceOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.ifaceData };

      } else {

        let date3 = new Date().getTime();

        this.ifaceOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0.5]] }] };

      }

      this.loading16 = false;

    });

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

    if (this.refresh != undefined)

      this.refresh.unsubscribe();

  }

}

