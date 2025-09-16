import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { interval } from 'rxjs';
import { AnalyticsService } from '../../analytics/analytics.service';
import { NbThemeService } from '@nebular/theme';
import { MpSecStatus } from './mpsecStatus';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../../analytics/deviceTimePeriods';
import { TunnelIPs } from './tunnelIPs';
import { TunnelStatus } from './tunnelStatus';
import { TunnelLatency } from './tunnelLatency';
import { TunnelJitter } from './tunnelJitter';
import { TunnelPktLoss } from './tunnelPktLoss';
import { ispName } from 'app/pages/analytics/mpsec-status/ispName';
import { LocalS } from 'app/auth/utils/Locstorage';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { CustomerName } from 'app/pages/details-pages/customerData';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
const htmlToPdfmake = require("html-to-pdfmake");
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
import { formatDate } from '@angular/common';

@Component({
  selector: 'tunnel',
  templateUrl: './tunnel.component.html',
  styleUrls: ['./tunnel.component.scss'],
  providers:[LocalS]
})
export class TunnelComponent implements AfterViewInit, OnDestroy {
  colorPalette = ['#32C5E9', '#e7bcf3', '#E690D1', '#9d96f5', '#FFDB5C', '#E062AE', '#fb7293',
    '#8378EA', '#fd7b5f', '#ff9f7f', '#9FE6B8', '#96BFFF', '#37A2DA', '#67E0E3'];
  jitterPalette = ['#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3',
    '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE'];
  latencyPalette = ['#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5',
    '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#9FE6B8', '#FFDB5C', '#fd7b5f'];
  pktLossPalette = ['#ff9f7f', '#E062AE', '#e7bcf3', '#8378EA', '#37A2DA', '#67E0E3', '#FFDB5C',
    '#fb7293', '#E690D1', '#9d96f5', '#96BFFF', '#32C5E9', '#9FE6B8'];
  selectedDevice = "";
  timeIntervals = timePeriods3;
  selectedTime = this.timeIntervals[0].value;
  selectedIP = "No_IP";
  echartsInstance: any;
  echartsInstance2: any;
  echartsInstance3: any;
  echartsInstance4: any;
  timeFormat:any;
  time:any;
  sub: any;
  themeSub: any;
  theme=''
  customerName:any;
  refresh: any;
  tunnels = [];
  ISPName=[];
  tunnelCount = 0;
  ipAddresses = [];
  tunnelStatus = [];
  tunnelLatency = [];
  tunnelJitter = [];
  tunnelPktLoss = [];
  legend = [];
  legend2 = [];
  legend3 = [];
  legend4 = [];
  statusOption: any;
  latencyOption: any;
  jitterOption: any;
  pktLossOption: any;
  themeOption: any;
  isDark = false;
  loading = false;
  loading2 = false;
  loading3 = false;
  loading4 = false;
  loading5 = false;
  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  dropdownList = [];
  selectedItems = [];
  dropdownSettings:IDropdownSettings;
  selectedIps = []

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
          let status = "DOWN";
          if (item.value[1] == 1)
            status = "UP";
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
      nameRotate: 90,
      type: 'time',
      nameGap: 20,
      show: false,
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
      name: "Status",
      nameLocation: "center",
      type: 'value',
      minInterval: 1,
      axisLabel: {
        formatter: function (val) {
          if (val == 1) {
            return "UP";
          } else if (val == 0) {
            return "DOWN";
          } else {
            return "";
          }
        }
      },
      min: -0.5,
      max: 1.5,
    },
    series: {
      data: this.tunnelStatus,
      type: 'line'
    },
  };

  baseOptions2 = {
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
      data: this.tunnelLatency,
      type: 'line'
    }],
    series1: [{
      data: this.tunnelJitter,
      type: 'line'
    }],
  };

  baseOptions3 = {
    color: this.pktLossPalette,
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
    series: [{
      data: this.tunnelPktLoss,
      type: 'line'
    }],
  };

  options = this.baseOptions;
  options2 = this.baseOptions2;
  options3 = this.baseOptions3;

  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService,private local:LocalS) {  this.getTheme();
   }
 getTheme() {
    this.theme = LocalS.getCurrentTheme();
    return this.theme;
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
  ngAfterViewInit() {
    //this.getTimePeriod()
    this.timeFormat = LocalS.getCurrentTime();
   this.timeIntervals = timePeriods3;
      const AppTime = LocalS.getMpsecOverlayTimePeriod(); // e.g., "15 minutes"
      this.selectedTime = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;

    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.reloadCurrentPage()
      }
    })
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.selectedDevice = value;
        this.getCustomerName();
        this.refreshMpSecStatus();
        this.updateIPs();
      }
    });

    this.refresh = interval(20000).subscribe(x => {
      this.refreshMpSecStatus();
    });

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      const echartColors: any = config.variables.echarts;

      if (config.name == "dark") {
        this.loadingOpts.textColor = '#fff';
        this.loadingOpts.maskColor = 'rgba(0, 0, 0, 0.5)';
        this.isDark = true;
      } else {
        this.loadingOpts.textColor = '#000';
        this.loadingOpts.maskColor = 'rgba(255, 255, 255, 0.8)';
        this.isDark = false;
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
      if (typeof this.echartsInstance3 != 'undefined') {
        this.echartsInstance3.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.echartsInstance3.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.echartsInstance4 != 'undefined') {
        this.echartsInstance4.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.echartsInstance4.setOption(this.themeOption); }, 1000);
      }
    });
  }

  getTimePeriod(){
    this.analyticsService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
       this.selectedTime = this.timeIntervals[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedTime = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedTime = this.timeIntervals[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.selectedTime = this.timeIntervals[0].value;
       }
      }
    })
   }


  onChartInit(e: any) {
    this.echartsInstance = e;
  }

  onChartInit2(e: any) {
    this.echartsInstance2 = e;
  }

  onChartInit3(e: any) {
    this.echartsInstance3 = e;
  }

  onChartInit4(e: any) {
    this.echartsInstance4 = e;
  }

  reloadCurrentPage(){
    window.location.reload()
  }

  updateSelectedTime(interval) {
    console.log("selected time",interval);
    LocalS.saveMpsecOverlayTimePeriod(interval);
    if (interval != "custom") {
      this.getData();
    } else {

    }
  }

  getISP(){
    this.ISPName = [];
    this.analyticsService.getISPName().subscribe((data:ispName[]) =>{
      console.log(data)
      if (data.length != 0) {
        data.forEach(result =>{
          let wan_int = "eth"+ (parseInt(result.wan_interface)-1)
          this.ISPName.push({wan_interface:wan_int,isp_name:result.isp_name})
        })
        console.log(this.ISPName)
      }
    })
   }

  updateIPs() {
    this.ipAddresses = [];
    this.analyticsService.getTunnelRemoteIPs().subscribe((data: TunnelIPs[]) => {
      data.forEach(result => {
        // this.ipAddresses.push({ name: result.vpn_name + " - " + result.remote_ip, ip: result.remote_ip });
        this.ipAddresses = [...this.ipAddresses, { name: result.vpn_name + " - " + result.remote_ip, ip: result.remote_ip }];
      });

      try {
        console.log("ipad",this.ipAddresses)
        // this.selectedIP = this.ipAddresses[0].ip;
        // this.selectedItems = this.ipAddresses[0].name;
        console.log(this.selectedItems)

      this.dropdownSettings = {
        singleSelection: false,
        idField: 'ip',
        textField: 'name',
        selectAllText: 'Select All',
        unSelectAllText: 'UnSelect All',
        itemsShowLimit: 1,
        allowSearchFilter: true
      };
      } catch {
        this.selectedIP = "No_IP_Addresses";
      }

        this.getData();
    });
  }
  onItemSelect(item: any) {
    console.log('items',this.selectedItems)
    this.getData()
  }
  onSelectAll(items: any) {
    console.log(items);
  }
  onRangeChange(event) {
    if (event.start && event.end) {
      //console.log(event.start);
      //console.log(event.end);
      //this.getData(this.selectedIP);
    }
  }

 getData() {
  if (this.selectedTime !== "custom") {
    LocalS.saveMpsecOverlayTimePeriod(this.selectedTime);
  }

  this.selectedIps = this.selectedItems.map((x: any) => x.ip);
  console.log(this.selectedIps);

  let sample = "";
  let statusSample = "";
  if (this.selectedTime !== "1 hours" && this.selectedTime !== "3 hours") {
    sample = "max";
    statusSample = "min"; // min for down times
  }

  if (this.selectedIps.length > 0) {
    if (this.echartsInstance) {
      this.echartsInstance.setOption(this.baseOptions, true);
      this.echartsInstance.setOption(this.themeOption);
    }

    this.tunnelStatus = [];
    this.legend = [];
    this.loading2 = true;

    this.analyticsService.getTunnelConnectionStatus(this.selectedTime, this.selectedIps).subscribe((data: TunnelStatus[]) => {
      if (data.length !== 0) {
        let tempData: { [key: string]: any[] } = {};
        data.forEach(result => {
          if (!result.interface || result.interface.length <= 3) return;
          let wan_int = result.interface.slice(3);
          if (!wan_int || isNaN(Number(wan_int))) return;

          let date2 = this.local.time_format(result.time, this.timeFormat);
          tempData[wan_int] ||= [];
          tempData[wan_int].push([date2, result.is_up]);
        });

        Object.keys(tempData).forEach(key => {
          let interface_label_name = Number(key) > 20 ? "VWAN" + (Number(key) - 20) : "WAN" + Number(key);
          this.legend.push(interface_label_name);
          this.tunnelStatus.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: statusSample });
        });

        this.statusOption = { legend: { data: this.legend }, dataZoom: { start: 0, end: 100 }, series: this.tunnelStatus };
      } else {
        let date3 = new Date().getTime();
        this.statusOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
      }
      this.loading2 = false;
    });

    // Latency
    if (this.echartsInstance2) {
      this.echartsInstance2.setOption(this.baseOptions2, true);
      this.echartsInstance2.setOption(this.themeOption);
    }

    this.tunnelLatency = [];
    this.legend2 = [];
    this.loading3 = true;

    this.analyticsService.getTunnelLatency(this.selectedTime, this.selectedIps).subscribe((data: TunnelLatency[]) => {
      if (data.length !== 0) {
        let tempData: { [key: string]: any[] } = {};
        data.forEach(result => {
          if (!result.interface || result.interface.length <= 3) return;
          let wan_int = result.interface.slice(3);
          if (!wan_int || isNaN(Number(wan_int))) return;

          let date2 = this.local.time_format(result.time, this.timeFormat);
          tempData[wan_int] ||= [];
          tempData[wan_int].push([date2, (Number(result.latency) / 1000).toFixed(0)]);
        });

        Object.keys(tempData).forEach(key => {
          let interface_label_name = Number(key) > 20 ? "VWAN" + (Number(key) - 20) : "WAN" + Number(key);
          this.legend2.push(interface_label_name);
          this.tunnelLatency.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });
        });

        this.latencyOption = { color: this.latencyPalette, legend: { data: this.legend2 }, dataZoom: { start: 0, end: 100 }, series: this.tunnelLatency };
      } else {
        let date3 = new Date().getTime();
        this.latencyOption = {
          color: this.latencyPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]
        };
      }
      this.loading3 = false;
    });

    // Jitter
    if (this.echartsInstance3) {
      this.echartsInstance3.setOption(this.baseOptions2, true);
      this.echartsInstance3.setOption(this.themeOption);
    }

    this.tunnelJitter = [];
    this.legend3 = [];
    this.loading4 = true;

    this.analyticsService.getTunnelJitter(this.selectedTime, this.selectedIps).subscribe((data: TunnelJitter[]) => {
      if (data.length !== 0) {
        let tempData: { [key: string]: any[] } = {};
        data.forEach(result => {
          if (!result.interface || result.interface.length <= 3) return;
          let wan_int = result.interface.slice(3);
          if (!wan_int || isNaN(Number(wan_int))) return;

          let date2 = this.local.time_format(result.time, this.timeFormat);
          tempData[wan_int] ||= [];
          tempData[wan_int].push([date2, result.jitter]);
        });

        Object.keys(tempData).forEach(key => {
          let interface_label_name = Number(key) > 20 ? "VWAN" + (Number(key) - 20) : "WAN" + Number(key);
          this.legend3.push(interface_label_name);
          this.tunnelJitter.push({ name: interface_label_name, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });
        });

        this.jitterOption = { color: this.jitterPalette, legend: { data: this.legend3 }, dataZoom: { start: 0, end: 100 }, series: this.tunnelJitter };
      } else {
        let date3 = new Date().getTime();
        this.jitterOption = { color: this.jitterPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
      }
      this.loading4 = false;
    });

    // Packet Loss
    if (this.echartsInstance4) {
      this.echartsInstance4.setOption(this.baseOptions3, true);
      this.echartsInstance4.setOption(this.themeOption);
    }

    this.tunnelPktLoss = [];
    this.legend4 = [];
    this.loading5 = true;

    this.analyticsService.getTunnelPktLoss(this.selectedTime, this.selectedIps).subscribe((data: TunnelPktLoss[]) => {
      if (data.length > 0) {
        let tempData: { [key: string]: any[] } = {};
        data.forEach(result => {
          if (!result.interface || result.interface.length <= 3) return;
          let wan_in = result.interface.slice(3);
          if (!wan_in || isNaN(Number(wan_in))) return;

          let wan_int = Number(wan_in) > 20 ? "VWAN" + (Number(wan_in) - 20) : "WAN" + Number(wan_in);
          let date2 = this.local.time_format(result.time, this.timeFormat);

          tempData[wan_int + " PktLossIn"] ||= [];
          tempData[wan_int + " PktLossIn"].push([date2, result.pkt_loss_in]);

          tempData[wan_int + " PktLossOut"] ||= [];
          tempData[wan_int + " PktLossOut"].push([date2, result.pkt_loss_out]);
        });

        Object.keys(tempData).forEach(key => {
          this.legend4.push(key);
          this.tunnelPktLoss.push({ name: key, type: 'line', data: tempData[key], showSymbol: false, sampling: sample });
        });

        this.pktLossOption = { legend: { data: this.legend4 }, dataZoom: { start: 0, end: 100 }, series: this.tunnelPktLoss };
      } else {
        let date3 = new Date().getTime();
        this.pktLossOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
      }
      this.loading5 = false;
    });

  } else {
    let date3 = new Date().getTime();
    this.statusOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
    this.latencyOption = {
      color: this.latencyPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]
    };
    this.jitterOption = { color: this.jitterPalette, legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
    this.pktLossOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
  }
}

  refreshMpSecStatus() {
    this.getISP();
    this.loading = true;
    this.tunnels = [];
    this.tunnelCount = 0;
    let isp_name;
    this.analyticsService.getTunnelStats("5 minutes").subscribe((data: MpSecStatus[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          isp_name = this.ISPName.find(el => el.wan_interface === result.interface)?.isp_name || '';
          let wan_int = result.interface.slice(3, result.interface.length);
         // getting from  eth1,2,3,4  and 21,22 like that.so reducing 20 for VWAN or 0  for WAN Interface here
         let interface_label_name=(Number(wan_int)) >20?"VWAN" + (Number(wan_int) - 20):"WAN" + (Number(wan_int));
         let wanInterface = interface_label_name;

          let isUp = false;
          let primary = "Backup";
          let latency: any;
          let avgLatency = (result.average_latency / 1000).toFixed(0);
          let jitter: any;
          let pktLossIn: any;
          let pktLossOut: any;

          if (result.is_up)
            isUp = true;
          if (result.is_primary)
            primary = "Primary";

            if (result.latency != null){
              latency = (result.latency / 1000).toFixed(0);
              if(latency < 1){
                latency="<1"
              }
            }
            else
              latency = "";

            if (result.jitter != null && result.jitter>=1)
              jitter = (result.jitter)
            else if(result.jitter<1)
              jitter = '<1'
            else
              jitter = "";

          if (result.pkt_loss_in != null)
            pktLossIn = result.pkt_loss_in;
          else
            pktLossIn = "";

          if (result.pkt_loss_out != null)
            pktLossOut = result.pkt_loss_out;
          else
            pktLossOut = "";

          this.tunnels.push({
            name: result.vpn_name, local_ip: result.local_ip, remote_ip: result.remote_ip, wan: wanInterface,isp_name:isp_name, weight: result.weight,
            status: isUp, state: primary, latency: latency, avgLatency: avgLatency, jitter: jitter, avgJitter: result.average_jitter,
            pktLossIn: pktLossIn, pktLossOut: pktLossOut, avgPktLossIn: result.average_in_pkt_loss, avgPktLossOut: result.average_out_pkt_loss
          });
          this.tunnelCount += 1;
        });
      } else {
        this.tunnels = [{
          name: "No Data", local_ip: "-", remote_ip: "-", wan: "-",isp_name:"-", status: false, weight: "-", state: "-", latency: "-", avgLatency: "-",
          jitter: "-", avgJitter: "-", pktLossIn: "-", pktLossOut: "-", avgPktLossIn: "-", avgPktLossOut: "-"
        }];
      }

      this.loading = false;
    });
  }

   async printChart(ID, interval, report) {
    let name = LocalS.getInstanceName()
    let customer = this.customerName
   let localip = this.selectedIps && this.selectedIps.length > 0
  ? this.selectedIps.join(', ')
  : "No Local IP Selected";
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
               <p>IP: ${localip}<p>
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
   let ip1 = this.selectedIps && this.selectedIps.length > 0
  ? this.selectedIps.join(', ')
  : "No Local IP Selected";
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
      var ip = ("IP: " + ip1)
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
      pdf.text(ip, 5, 80);
      // pdf.text("Date : " + today)
      pdf.addImage(contentDataURL, 'png', 0, 90, width, height);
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
