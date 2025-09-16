import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../../analytics/analytics.service';
import { NbThemeService } from '@nebular/theme';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../../analytics/deviceTimePeriods';
import { QosRules } from './qosRules';
import { QosTrafficInbound } from './qosTrafficInbound';
import { QosTrafficOutbound } from './qosTrafficOutbound';
import { QosLossInbound } from './qosLossInbound';
import { QosLossOutbound } from './qosLossOutbound';
import { NbToastrService } from '@nebular/theme';
import { LocalS } from 'app/auth/utils/Locstorage';
import { formatDate } from '@angular/common';
import { CustomerName } from 'app/pages/details-pages/customerData';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
const htmlToPdfmake = require("html-to-pdfmake");
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'qos',
  templateUrl: './qos.component.html',
  styleUrls: ['./qos.component.scss'],
  providers:[LocalS]
})
export class QosComponent implements AfterViewInit, OnDestroy {
  colorPalette = ['#37A2DA', '#67E0E3', '#71df9e', '#9FE6B8', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#32C5E9', '#FFDB5C'];
  timeIntervals = timePeriods1;
  selectedDevice = "";
  selectedTime = this.timeIntervals[0].value;
  selectedRule = null;
  inPrimaryInstance: any;
  outPrimaryInstance: any;
  timeFormat:any;
  theme=''
  customerName:any;
  inDowngradedInstance: any;
  outDowngradedInstance: any;
  inDiscardedInstance: any;
  outDiscardedInstance: any;
  inPktLossInstance: any;
  outPktLossInstance: any;

  sub: any;
  themeSub: any;
  qosRules = [];
  inPrimaryData = [];
  outPrimaryData = [];
  inDowngradedData = [];
  outDowngradedData = [];
  inDiscardedData = [];
  outDiscardedData = [];
  inPktLossData = [];
  outPktLossData = [];
  time:any;
  inPrimaryOption: any;
  outPrimaryOption: any;
  inDowngradedOption: any;
  outDowngradedOption: any;
  inDiscardedOption: any;
  outDiscardedOption: any;
  inPktLossOption: any;
  outPktLossOption: any;
  themeOption: any;
  loading = false;
  loading2 = false;
  loading3 = false;
  loading4 = false;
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
          result += item.marker + item.seriesName + ": " + item.value[1] + " Mbps</br>";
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
      name: 'Mbps',
      nameLocation: 'center',
      nameRotate: 90,
      nameGap: 30,
    },
    series: [{
      data: this.inPrimaryData,
      type: 'line'
    }],
  };

  baseOptions2 = {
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
      data: this.inPktLossData,
      type: 'line'
    }],
  };

  options = this.baseOptions;

  options2 = this.baseOptions2;

  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService, private toastrService: NbToastrService,private local:LocalS) {
    this.getTheme();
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
    const qosTime = LocalS.getQosTimePeriod();
   this.selectedTime = qosTime && qosTime.trim() !== '' ? qosTime : '5 minutes';
    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.reloadCurrentPage()
      }
    })
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.selectedDevice = value;
        this.updateQoSRules();
        this.getCustomerName();
      }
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

      if (typeof this.inPrimaryInstance != 'undefined') {
        this.inPrimaryInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.inPrimaryInstance.setOption(this.themeOption); }, 1000);
      }

      if (typeof this.outPrimaryInstance != 'undefined') {
        this.outPrimaryInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.outPrimaryInstance.setOption(this.themeOption); }, 1000);
      }

      if (typeof this.inDowngradedInstance != 'undefined') {
        this.inDowngradedInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.inDowngradedInstance.setOption(this.themeOption); }, 1000);
      }

      if (typeof this.outDowngradedInstance != 'undefined') {
        this.outDowngradedInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.outDowngradedInstance.setOption(this.themeOption); }, 1000);
      }

      if (typeof this.inDiscardedInstance != 'undefined') {
        this.inDiscardedInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.inDiscardedInstance.setOption(this.themeOption); }, 1000);
      }

      if (typeof this.outDiscardedInstance != 'undefined') {
        this.outDiscardedInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.outDiscardedInstance.setOption(this.themeOption); }, 1000);
      }

      if (typeof this.inPktLossInstance != 'undefined') {
        this.inPktLossInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.inPktLossInstance.setOption(this.themeOption); }, 1000);
      }

      if (typeof this.outPktLossInstance != 'undefined') {
        this.outPktLossInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.outPktLossInstance.setOption(this.themeOption); }, 1000);
      }
    });
  }

  onInPrimaryChartInit(e: any) {
    this.inPrimaryInstance = e;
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


  onOutPrimaryChartInit(e: any) {
    this.outPrimaryInstance = e;
  }

  reloadCurrentPage(){
    window.location.reload()
  }

  onInDowngradedChartInit(e: any) {
    this.inDowngradedInstance = e;
  }

  onOutDowngradedChartInit(e: any) {
    this.outDowngradedInstance = e;
  }

  onInDiscardedChartInit(e: any) {
    this.inDiscardedInstance = e;
  }

  onOutDiscardedChartInit(e: any) {
    this.outDiscardedInstance = e;
  }

  onInPktLossChartInit(e: any) {
    this.inPktLossInstance = e;
  }

  onOutPktLossChartInit(e: any) {
    this.outPktLossInstance = e;
  }

  updateQoSRules() {
    this.qosRules = [];
    this.analyticsService.getQosRules().subscribe((data: QosRules[]) => {
      data.forEach(result => {
        this.qosRules = [...this.qosRules, { rule: result.qos_rule_name }];
      });

      try {
        this.selectedRule = this.qosRules[0].rule;
      } catch {
        this.selectedRule = null;
      }
      this.getData(this.selectedRule);
    });
  }

  updateSelectedTime(interval) {
    this.selectedTime = interval;
    if (this.selectedTime != "custom") {
      this.getData(this.selectedRule);
    } else {

    }
  }

  getData(rule) {
    let sample = "";
     LocalS.saveQosTimePeriod(this.selectedTime);
    if (this.selectedTime != "1 hours" && this.selectedTime != "3 hours") {
      sample = "max";
    }

    this.inPrimaryData = [];
    if (this.inPrimaryInstance) {
      this.inPrimaryInstance.setOption(this.baseOptions, true);
      this.inPrimaryInstance.setOption(this.themeOption);
    }

    this.inDowngradedData = [];
    if (this.inDowngradedInstance) {
      this.inDowngradedInstance.setOption(this.baseOptions, true);
      this.inDowngradedInstance.setOption(this.themeOption);
    }

    this.inDiscardedData = [];
    if (this.inDiscardedInstance) {
      this.inDiscardedInstance.setOption(this.baseOptions, true);
      this.inDiscardedInstance.setOption(this.themeOption);
    }

    this.loading = true;
    this.analyticsService.getQosTrafficInbound(this.selectedTime, rule).subscribe((data: QosTrafficInbound[]) => {
      if (data.length > 0) {
        let tempInPrimData = {};
        let tempInDownData = {};
        let tempInDiscData = {};
        let legend = [];
        data.forEach(result => {
          let date2 = this.local.time_format(result.time,this.timeFormat)
          try {
            tempInPrimData[result.wan_interface].push([date2, (Number(result.in_primary_rate) / 1000000)]);
          } catch {
            tempInPrimData[result.wan_interface] = [];
            tempInPrimData[result.wan_interface].push([date2, (Number(result.in_primary_rate) / 1000000)]);
          }
          try {
            tempInDownData[result.wan_interface].push([date2, (Number(result.in_downgraded_rate) / 1000000)]);
          } catch {
            tempInDownData[result.wan_interface] = [];
            tempInDownData[result.wan_interface].push([date2, (Number(result.in_downgraded_rate) / 1000000)]);
          }
          try {
            tempInDiscData[result.wan_interface].push([date2, (Number(result.in_discarded) / 1000000)]);
          } catch {
            tempInDiscData[result.wan_interface] = [];
            tempInDiscData[result.wan_interface].push([date2, (Number(result.in_discarded) / 1000000)]);
          }
        });

        Object.keys(tempInPrimData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.inPrimaryData.push({ name: interface_label_name, type: 'line', data: tempInPrimData[key], showSymbol: false, sampling: sample });
        });
        Object.keys(tempInDownData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          this.inDowngradedData.push({ name: interface_label_name, type: 'line', data: tempInDownData[key], showSymbol: false, sampling: sample });
        });
        Object.keys(tempInDiscData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          this.inDiscardedData.push({ name: interface_label_name, type: 'line', data: tempInDiscData[key], showSymbol: false, sampling: sample });
        });

        this.inPrimaryOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.inPrimaryData };
        this.inDowngradedOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.inDowngradedData };
        this.inDiscardedOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.inDiscardedData };
      } else {
        let date3 = new Date().getTime();
        this.inPrimaryOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
        this.inDowngradedOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
        this.inDiscardedOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
      }
      this.loading = false;
    });


    this.outPrimaryData = [];
    if (this.outPrimaryInstance) {
      this.outPrimaryInstance.setOption(this.baseOptions, true);
      this.outPrimaryInstance.setOption(this.themeOption);
    }

    this.outDowngradedData = [];
    if (this.outDowngradedInstance) {
      this.outDowngradedInstance.setOption(this.baseOptions, true);
      this.outDowngradedInstance.setOption(this.themeOption);
    }

    this.outDiscardedData = [];
    if (this.outDiscardedInstance) {
      this.outDiscardedInstance.setOption(this.baseOptions, true);
      this.outDiscardedInstance.setOption(this.themeOption);
    }
    this.loading2 = true;
    this.analyticsService.getQosTrafficOutbound(this.selectedTime, rule).subscribe((data: QosTrafficOutbound[]) => {
      if (data.length > 0) {
        let tempOutPrimData = {};
        let tempOutDownData = {};
        let tempOutDiscData = {};
        let legend = [];
        data.forEach(result => {
          let date2 =this.local.time_format(result.time,this.timeFormat)

          try {
            tempOutPrimData[result.wan_interface].push([date2, (Number(result.out_primary_rate) / 1000000)]);
          } catch {
            tempOutPrimData[result.wan_interface] = [];
            tempOutPrimData[result.wan_interface].push([date2, (Number(result.out_primary_rate) / 1000000)]);
          }
          try {
            tempOutDownData[result.wan_interface].push([date2, (Number(result.out_downgraded_rate) / 1000000)]);
          } catch {
            tempOutDownData[result.wan_interface] = [];
            tempOutDownData[result.wan_interface].push([date2, (Number(result.out_downgraded_rate) / 1000000)]);
          }
          try {
            tempOutDiscData[result.wan_interface].push([date2, (Number(result.out_discarded) / 1000000)]);
          } catch {
            tempOutDiscData[result.wan_interface] = [];
            tempOutDiscData[result.wan_interface].push([date2, (Number(result.out_discarded) / 1000000)]);
          }
        });

        Object.keys(tempOutPrimData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.outPrimaryData.push({ name: interface_label_name, type: 'line', data: tempOutPrimData[key], showSymbol: false, sampling: sample });
        });
        Object.keys(tempOutDownData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          this.outDowngradedData.push({ name: interface_label_name, type: 'line', data: tempOutDownData[key], showSymbol: false, sampling: sample });
        });
        Object.keys(tempOutDiscData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          this.outDiscardedData.push({ name:interface_label_name, type: 'line', data: tempOutDiscData[key], showSymbol: false, sampling: sample });
        });

        this.outPrimaryOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.outPrimaryData };
        this.outDowngradedOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.outDowngradedData };
        this.outDiscardedOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.outDiscardedData };
      } else {
        let date3 = new Date().getTime();
        this.outPrimaryOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
        this.outDowngradedOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
        this.outDiscardedOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
      }
      this.loading2 = false;
    });


    this.inPktLossData = [];
    if (this.inPktLossInstance) {
      this.inPktLossInstance.setOption(this.baseOptions2, true);
      this.inPktLossInstance.setOption(this.themeOption);
    }
    this.loading3 = true;
    this.analyticsService.getQosLossInbound(this.selectedTime, rule).subscribe((data: QosLossInbound[]) => {
      if (data.length > 0) {
        let tempInPktLossData = {};
        let legend = [];
        data.forEach(result => {
          let date2 =this.local.time_format(result.time,this.timeFormat)

          try {
            tempInPktLossData[result.wan_interface].push([date2, Number(result.in_loss_ratio)]);
          } catch {
            tempInPktLossData[result.wan_interface] = [];
            tempInPktLossData[result.wan_interface].push([date2, Number(result.in_loss_ratio)]);
          }
        });

        Object.keys(tempInPktLossData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.inPktLossData.push({ name: interface_label_name, type: 'line', data: tempInPktLossData[key], showSymbol: false, sampling: sample });
        });

        this.inPktLossOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.inPktLossData };
      } else {
        let date3 = new Date().getTime();
        this.inPktLossOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
      }
      this.loading3 = false;
    });


    this.outPktLossData = [];
    if (this.outPktLossInstance) {
      this.outPktLossInstance.setOption(this.baseOptions2, true);
      this.outPktLossInstance.setOption(this.themeOption);
    }
    this.loading4 = true;
    this.analyticsService.getQosLossOutbound(this.selectedTime, rule).subscribe((data: QosLossOutbound[]) => {
      if (data.length > 0) {
        let tempOutPktLossData = {};
        let legend = [];
        data.forEach(result => {
          let date2 =this.local.time_format(result.time,this.timeFormat)

          try {
            tempOutPktLossData[result.wan_interface].push([date2, Number(result.out_pkt_loss_ratio)]);
          } catch {
            tempOutPktLossData[result.wan_interface] = [];
            tempOutPktLossData[result.wan_interface].push([date2, Number(result.out_pkt_loss_ratio)]);
          }
        });

        Object.keys(tempOutPktLossData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          legend.push(interface_label_name);
          this.outPktLossData.push({ name: interface_label_name, type: 'line', data: tempOutPktLossData[key], showSymbol: false, sampling: sample });
        });

        this.outPktLossOption = { legend: { data: legend }, dataZoom: { start: 0, end: 100 }, series: this.outPktLossData };
      } else {
        let date3 = new Date().getTime();
        this.outPktLossOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
      }
      this.loading4 = false;
    });
  }

  async printChart(ID, interval, report) {
    console.log(ID, interval, report)
    let name = LocalS.getInstanceName()
    let customer = this.customerName
    // let customerName=LocalS.getCustomerName()
    var today = new Date();
    let rule = this.selectedRule ? this.selectedRule : "No Rule Selected";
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
               <p>Rule Name: ${rule}<p>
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
    let rule = this.selectedRule ? this.selectedRule : "No Rule Selected";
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
         var RuleName = ("Rule Name: " + rule)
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
        pdf.text(RuleName, 5, 80);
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
  }
}
