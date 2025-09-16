import { Component, AfterViewInit } from '@angular/core';
import { AnalyticsService } from '../../analytics/analytics.service';
import { NbThemeService } from '@nebular/theme';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../../analytics/deviceTimePeriods';
import { MpSecQosRules } from './mpsecQosRules';
import { MpSecQosSites } from './mpsecQosSites';
import { MpSecQosLocalIPs } from './mpsecQosLocalIPs';
import { MpSecQosRemoteIPs } from './mpsecQosRemoteIPs';
import { MpSecQosTrafficInbound } from './mpsecQosTrafficInbound';
import { MpSecQosTrafficOutbound } from './mpsecQosTrafficOutbound';
import { MpSecQosLossInbound } from './mpsecQosLossInbound';
import { MpSecQosLossOutbound } from './mpsecQosLossOutbound';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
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
  selector: 'mpsec-qos',
  templateUrl: './mpsec-qos.component.html',
  styleUrls: ['./mpsec-qos.component.scss'],
  providers:[LocalS]
})
export class MpsecQosComponent implements AfterViewInit {
  inTrafficPalette = ["#009FB0", "#7A9248", "#8E8691", "#B77CB4", "#3B5C6B", "#B9912F", "#B2A185", "#B76480", "#8b8b83", "#A5D49D", "#326084", "AD7B7E", "#AB6592", "#ADADAD", "#FF9434"];
  outTrafficPalette = ["#7A9248", "#8E8691", "#B77CB4", "#3B5C6B", "#B9912F", "#B2A185", "#B76480", "#8b8b83", "#A5D49D", "#326084", "AD7B7E", "#AB6592", "#ADADAD", "#FF9434", "#009FB0"];
  inPktLossPalette = ["#8E8691", "#B77CB4", "#3B5C6B", "#B9912F", "#B2A185", "#B76480", "#8b8b83", "#A5D49D", "#326084", "AD7B7E", "#AB6592", "#ADADAD", "#FF9434", "#009FB0", "#7A9248"];
  outPktLossPalette = ["#B77CB4", "#3B5C6B", "#B9912F", "#B2A185", "#B76480", "#8b8b83", "#A5D49D", "#326084", "AD7B7E", "#AB6592", "#ADADAD", "#FF9434", "#009FB0", "#7A9248", "#8E8691"];
  timeIntervals = timePeriods3;
  selectedDevice = "";
  selectedTime = this.timeIntervals[0].value;
  selectedRule = null;
  selectedSite = null;
  selectedLocalIP = null;
  selectedRemoteIP = null;
  theme=''
  customerName:any;
  selectedRemoteIPs=[]
  selectedItems=[]
  inTrafficInstance: any;
  timeFormat:any;
  outTrafficInstance: any;
  inPktLossInstance: any;
  outPktLossInstance: any;
  time:any;
  sub: any;
  themeSub: any;
  rules = [];
  sites = [];
  localIPs = [];
  remoteIPs = [];
  dropdownSettings:IDropdownSettings;
  inTrafficPrimData = [];
  inTrafficDiscData = [];
  inTrafficDownGradeData = [];
  outTrafficPrimData = [];
  outTrafficDiscData = [];
  outTrafficDownGradeData = []
  inPktLossData = [];
  outPktLossData = [];
  inTrafficOption: any;
  outTrafficOption: any;
  inPktLossOption: any;
  outPktLossOption: any;
  themeOption: any;
  loading = false;
  loading2 = false;
  loading3 = false;
  loading4 = false;
  loading5 = false;
  loading6 = false;
  loading7 = false;
  loadingOpts = {
    text: 'loading',
    color: this.inTrafficPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  baseOptions = {
    color: this.inTrafficPalette,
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
      data: this.inTrafficPrimData,
      type: 'line'
    }],
  };

  baseOptions2 = {
    color: this.inTrafficPalette,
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

  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService,private local:LocalS) {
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
   // this.getTimePeriod()
      this.timeIntervals = timePeriods3;
    const AppTime = LocalS.getMpsecQosTimePeriod(); // e.g., "15 minutes"
    this.selectedTime = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;
    
    this.timeFormat = LocalS.getCurrentTime();
    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.reloadCurrentPage()
      }
    })
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.selectedDevice = value;
        this.getCustomerName();
        this.updateRulesSites();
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

      if (typeof this.inTrafficInstance != 'undefined') {
        this.inTrafficInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.inTrafficInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.outTrafficInstance != 'undefined') {
        this.outTrafficInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.outTrafficInstance.setOption(this.themeOption); }, 1000);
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

  onInTrafficChartInit(e: any) {
    this.inTrafficInstance = e;
  }

  onOutTrafficChartInit(e: any) {
    this.outTrafficInstance = e;
  }

  onInPktLossChartInit(e: any) {
    this.inPktLossInstance = e;
  }

  reloadCurrentPage(){
    window.location.reload()
  }

  onOutPktLossChartInit(e: any) {
    this.outPktLossInstance = e;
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


  updateRulesSites() {
     if (this.selectedTime != "custom") {
      LocalS.saveMpsecQosTimePeriod(this.selectedTime);
    }
    this.rules = [];
    this.loading5 = true;
    this.analyticsService.getMPSecQosRules(this.selectedTime).subscribe((data: MpSecQosRules[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          // this.rules.push(result.qos_rule_name);
          this.rules = [...this.rules, { rule: result.qos_rule_name }];
        });

        try {
          this.selectedRule = this.rules[0].rule;

        } catch {
          this.selectedRule = null;
        }
      } else {
        this.selectedRule = null;
      }

      this.loading5 = false;
      this.getSite()
    });

  }
  getSite(){
     if (this.selectedTime != "custom") {
      LocalS.saveMpsecQosTimePeriod(this.selectedTime);
    }
    this.sites = [];
    this.loading6 = true;
    this.analyticsService.getMPSecQosSites(this.selectedTime).subscribe((data: MpSecQosSites[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          // this.sites.push(result.site_name);
          this.sites = [...this.sites, { site: result.site_name }];
        });

        try {
          this.selectedSite = this.sites[0].site;
        } catch {
          this.selectedSite = null;
        }
      } else {
        this.selectedSite = null;
      }

      this.loading6 = false;
      this.updateIPs();
    });
  }

  updateIPs() {
    this.localIPs = [];
    this.loading7 = true;
    this.analyticsService.getMPSecQosLocal(this.selectedRule,this.selectedTime).subscribe((data: MpSecQosLocalIPs[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          // this.localIPs.push(result.local_wan);
          this.localIPs = [...this.localIPs, { ip: result.local_wan }];
        });

        try {
          this.selectedLocalIP = this.localIPs[0].ip;
        } catch {
          this.selectedLocalIP = null;
        }
      } else {
        this.selectedLocalIP = null;
      }

      this.loading7 = false;
      this.getremoteIp()
    });


  }
  getremoteIp(){
    this.remoteIPs = [];
    this.selectedItems=[]
    this.analyticsService.getMPSecQosRemote(this.selectedRule,this.selectedLocalIP,this.selectedSite,this.selectedTime).subscribe((data: MpSecQosRemoteIPs[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          // this.remoteIPs.push(result.remote_wan);
          this.remoteIPs = [...this.remoteIPs, { ip: result.remote_wan }];
        });

      } else {
        this.selectedRemoteIP = null;
        this.getData();
      }

      this.loading7 = false;
    });
    this.dropdownSettings = {
      singleSelection: false,
      idField: 'ip',
      textField: 'ip',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 1,
      allowSearchFilter: true
    };
  }

  updateSelectedTime(interval) {
    this.selectedTime = interval;
    if (this.selectedTime != "custom") {
      LocalS.saveMpsecQosTimePeriod(this.selectedTime);
      this.updateRulesSites()
      this.getData();
    } else {

    }
  }

  getData() {
    if (this.selectedTime != "custom") {
      LocalS.saveMpsecQosTimePeriod(this.selectedTime);
    }
    // if(this.selectedRule && this.selectedSite && this.selectedLocalIP && this.selectedItems.length>0){
    let sample = "";
    this.selectedItems.map((x:any)=>{
      this.selectedRemoteIPs.push(x.ip)
    })
    console.log(this.selectedRemoteIPs,"final")

    if (this.selectedTime != "1 hours" && this.selectedTime != "3 hours") {
      sample = "max";
    }

    this.inTrafficPrimData = [];
    this.inTrafficDiscData = [];
    this.inTrafficDownGradeData = []
    this.loading = true;
    if (this.inTrafficInstance) {
      this.inTrafficInstance.setOption(this.baseOptions, true);
      this.inTrafficInstance.setOption(this.themeOption);
    }
    this.analyticsService.getMPSecQosTrafficIn(this.selectedTime, this.selectedRule, this.selectedSite, this.selectedLocalIP, this.selectedRemoteIPs).subscribe((data: MpSecQosTrafficInbound[]) => {
      if (data.length > 0) {
        let legend = ["Primary Rate", "Discarded Rate", "Downgraded Rate" ];
        data.forEach(result => {
          let date2 = this.local.time_format(result.time,this.timeFormat)
          this.inTrafficPrimData.push([date2, (Number(result.in_primary_rate) / 1000000).toFixed(3)]);
          this.inTrafficDiscData.push([date2, (Number(result.in_discarded) / 1000000).toFixed(3)]);
          this.inTrafficDownGradeData.push([date2, (Number(result.in_downgraded_rate) / 1000000).toFixed(3)]);
        });

        this.inTrafficOption = {
          color: this.inTrafficPalette, legend: { type: 'scroll', data: legend }, dataZoom: { start: 0, end: 100 },
          series: [
            { name: "Primary Rate", type: 'line', data: this.inTrafficPrimData, showSymbol: false, sampling: sample },
            { name: "Discarded Rate", type: 'line', data: this.inTrafficDiscData, showSymbol: false, sampling: sample },
            { name: "Downgraded Rate", type: 'line', data: this.inTrafficDownGradeData, showSymbol: false, sampling: sample }
          ]
        };
      } else {
        let date3 = new Date().getTime();
        let legend = ["No Data"];
        this.inTrafficOption = {
          color: this.inTrafficPalette, legend: { type: 'scroll', data: legend }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]
        };
      }
      this.loading = false;
    });

    this.outTrafficPrimData = [];
    this.outTrafficDiscData = [];
    this.outTrafficDownGradeData = []
    this.loading2 = true;
    if (this.outTrafficInstance) {
      this.outTrafficInstance.setOption(this.baseOptions, true);
      this.outTrafficInstance.setOption(this.themeOption);
    }
    this.analyticsService.getMPSecQosTrafficOut(this.selectedTime, this.selectedRule, this.selectedSite, this.selectedLocalIP, this.selectedRemoteIPs).subscribe((data: MpSecQosTrafficOutbound[]) => {
      if (data.length > 0) {
        let legend = ["Primary Rate", "Discarded Rate", "Downgraded Rate"];
        data.forEach(result => {
          let date2 =this.local.time_format(result.time,this.timeFormat)
          this.outTrafficPrimData.push([date2, (Number(result.out_primary_rate) / 1000000).toFixed(3) ]);
          this.outTrafficDiscData.push([date2, (Number(result.out_discarded) / 1000000).toFixed(3) ]);
          this.outTrafficDownGradeData.push([date2, (Number(result.out_downgraded_rate) / 1000000).toFixed(3) ]);
        });

        this.outTrafficOption = {
          color: this.outTrafficPalette, legend: { type: 'scroll', data: legend }, dataZoom: { start: 0, end: 100 },
          series: [
            { name: "Primary Rate", type: 'line', data: this.outTrafficPrimData, showSymbol: false, sampling: sample },
            { name: "Discarded Rate", type: 'line', data: this.outTrafficDiscData, showSymbol: false, sampling: sample },
            { name: "Downgraded Rate", type: 'line', data: this.outTrafficDownGradeData, showSymbol: false, sampling: sample }
          ]
        };
      } else {
        let date3 = new Date().getTime();
        let legend = ["No Data"];
        this.outTrafficOption = {
          color: this.outTrafficPalette, legend: { type: 'scroll', data: legend }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]
        };
      }
      this.loading2 = false;
    });

    this.inPktLossData = [];
    this.loading3 = true;
    if (this.inPktLossInstance) {
      this.inPktLossInstance.setOption(this.baseOptions2, true);
      this.inPktLossInstance.setOption(this.themeOption);
    }
    this.analyticsService.getMPSecQosLossIn(this.selectedTime, this.selectedRule, this.selectedSite, this.selectedLocalIP, this.selectedRemoteIPs).subscribe((data: MpSecQosLossInbound[]) => {
      if (data.length > 0) {
        let legend = ["Packet Loss"];
        data.forEach(result => {
          let date2 =this.local.time_format(result.time,this.timeFormat)
          this.inPktLossData.push([date2, Number(result.in_loss_ratio)]);
        });

        this.inPktLossOption = {
          color: this.inPktLossPalette, legend: { type: 'scroll', data: legend }, dataZoom: { start: 0, end: 100 }, series: [{ name: "Packet Loss", type: 'line', data: this.inPktLossData, showSymbol: false, sampling: sample }]
        };
      } else {
        let date3 = new Date().getTime();
        let legend = ["No Data"];
        this.inPktLossOption = {
          color: this.inPktLossPalette, legend: { type: 'scroll', data: legend }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]
        };
      }
      this.loading3 = false;
    });

    this.outPktLossData = [];
    this.loading4 = true;
    if (this.outPktLossInstance) {
      this.outPktLossInstance.setOption(this.baseOptions2, true);
      this.outPktLossInstance.setOption(this.themeOption);
    }
    this.analyticsService.getMPSecQosLossOut(this.selectedTime, this.selectedRule, this.selectedSite, this.selectedLocalIP, this.selectedRemoteIPs).subscribe((data: MpSecQosLossOutbound[]) => {
      if (data.length > 0) {
        let legend = ["Packet Loss"];
        data.forEach(result => {
          let date2 = this.local.time_format(result.time,this.timeFormat)
          this.outPktLossData.push([date2, Number(result.out_pkt_loss_ratio)]);
        });

        this.outPktLossOption = {
          color: this.outPktLossPalette, legend: { type: 'scroll', data: legend }, dataZoom: { start: 0, end: 100 }, series: [{ name: "Packet Loss", type: 'line', data: this.outPktLossData, showSymbol: false, sampling: sample }]
        };
      } else {
        let date3 = new Date().getTime();
        let legend = ["No Data"];
        this.outPktLossOption = {
          color: this.outPktLossPalette, legend: { type: 'scroll', data: legend }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]
        };
      }
      this.loading4 = false;
    });
  // }
  }
  onItemSelect(item: any) {
    console.log('items',this.selectedItems)
    this.getData()
  }
  onSelectAll(items: any) {
    console.log(items);
  }
  
  async printChart(ID, interval, report) {
    console.log(ID, interval, report)
    let name = LocalS.getInstanceName()
    let customer = this.customerName
    let site = this.selectedSite ? this.selectedSite : "No Site Selected";
    let localip = this.selectedLocalIP ? this.selectedLocalIP : "No Local IP Selected";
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
               <p>Rule Name/Local IP/Site: ${rule}/${localip}/${site}<p>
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
     let site = this.selectedSite ? this.selectedSite : "No Site Selected";
    let localip = this.selectedLocalIP ? this.selectedLocalIP : "No Local IP Selected";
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
         var site = ("Site Name: " + site)
         var localip = ("Local IP: " + localip)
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
        pdf.text(site, 5, 90);
        pdf.text(localip, 5, 100);
      // pdf.text("Date : " + today)
      pdf.addImage(contentDataURL, 'png', 0, 110, width, height);
      pdf.save(name + "__" + ID + '__' + today + '.pdf')
    });
  }
}
