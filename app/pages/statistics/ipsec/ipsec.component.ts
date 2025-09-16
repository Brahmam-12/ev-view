import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { interval } from 'rxjs';
import { AnalyticsService } from '../../analytics/analytics.service';
import { NbThemeService } from '@nebular/theme';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../../analytics/deviceTimePeriods';
import { IPSecStatus } from './ipsecStatus';
import { IPSecTunnel } from './ipsecTunnel';
import { IPSecTunnelStatus } from './ipsecTunnelStatus';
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
  selector: 'ipsec',
  templateUrl: './ipsec.component.html',
  styleUrls: ['./ipsec.component.scss'],
  providers:[LocalS]
})
export class IpsecComponent implements AfterViewInit, OnDestroy {
  colorPalette = ['#37A2DA'];
  timeIntervals = timePeriods;
  selectedTime = this.timeIntervals[0].value;
  selectedTunnel = null;
  echartsInstance: any;
  timeFormat:any;
  sub: any;
  themeSub: any;
  refresh: any;
  time:any;
  ipsecInfo = [];
  legend = [];
  customerName=''
  tunnels = [];
  tunnelData = [];
  mergeOption: any;
  themeOption: any;
    theme = '';
  isDark = false;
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
          name: "IPSec Tunnel",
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
      data: this.tunnelData,
      type: 'line'
    },
  };

  options = this.baseOptions;

  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService,private local:LocalS) {
    this.getTheme()
   }
    getTheme() {
    this.theme = LocalS.getCurrentTheme();
    return this.theme;
  }

  ngAfterViewInit() {
    this.getTimePeriod()
    this.timeFormat = LocalS.getCurrentTime();
      this.timeIntervals = timePeriods;
     const AppTime = LocalS.getIpsecTimePeriod(); // e.g., "15 minutes"
      this.selectedTime = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;
    
    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.reloadCurrentPage()
      }
    })
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.getCustomerName();
        this.refreshIPSecStatus();
        this.updateTunnels();
      }
    });

    this.refresh = interval(20000).subscribe(x => {
      this.refreshIPSecStatus();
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

  onChartInit(e: any) {
    this.echartsInstance = e;
  }

  updateSelectedTime(interval) {
    if (interval != "custom") {
      this.getData(this.selectedTunnel);
    } else {

    }
  }
  reloadCurrentPage(){
    window.location.reload()
  }

  refreshIPSecStatus() {
    this.ipsecInfo = [];
    this.loading = true;
    this.analyticsService.getIPSecInfo().subscribe((data: IPSecStatus[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          let tunnelStatus = (Number(result.status) >= 1 ? true : false);
          this.ipsecInfo.push({ tunnel_name: result.tunnel_name, status: tunnelStatus });
        });
      } else {
        this.ipsecInfo = [{ tunnel_name: "No Data", status: false }];
      }
      this.loading = false;
    });
  }

  updateTunnels() {
    this.tunnels = [];
    this.analyticsService.getIPSecTunnels().subscribe((data: IPSecTunnel[]) => {
      data.forEach(result => {
        this.tunnels = [...this.tunnels, { name: result.tunnel_name }];
      });

      try {
        this.selectedTunnel = this.tunnels[0].name;
      } catch {
        this.selectedTunnel = null;
      }
      this.getData(this.selectedTunnel);
    });
  }

  getData(tunnel) {
     if (this.selectedTime != "custom") {
      LocalS.saveIpsecTimePeriod(this.selectedTime);
    }
    if (this.echartsInstance) {
      this.echartsInstance.setOption(this.baseOptions, true);
      this.echartsInstance.setOption(this.themeOption);
    }
    this.legend = [tunnel];
    this.tunnelData = [];
    this.loading2 = true;
    this.analyticsService.getIPSecTunnelStatus(this.selectedTime, tunnel).subscribe((data: IPSecTunnelStatus[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          let date2 = this.local.time_format(result.time,this.timeFormat)
          let tunnelStatus = Number(result.status);
          if (tunnelStatus > 1)
            tunnelStatus = 1;
          this.tunnelData.push([date2, tunnelStatus]);
        });

        let sample = "";

        if (this.selectedTime != "1 hours" && this.selectedTime != "3 hours") {
          sample = "min"; // this is min instead of max to identify down times
        }

        this.mergeOption = { legend: { data: this.legend }, dataZoom: { start: 0, end: 100 }, series: [{ name: tunnel, type: "line", data: this.tunnelData, showSymbol: false, sampling: sample }] };
      } else {
        let date3 = new Date().getTime();
        this.mergeOption = { legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }] };
      }
      this.loading2 = false;
    });
  }

    async printChart(ID, interval, report) {
      console.log(ID, interval, report)
      let name = LocalS.getInstanceName()
      let customer = this.customerName
      // let customerName=LocalS.getCustomerName()
      var today = new Date();
      var ipsec_tunnel = this.selectedTunnel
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
                <p>IPSEC Tunnel Name: ${ipsec_tunnel}<p>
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
      let ipsec_tunnel = this.selectedTunnel
      let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
      let id = '#' + ID
      await html2canvas(document.querySelector(`${id}`)).then(canvas => {
        const contentDataURL = canvas.toDataURL('image/png')
        let pdf = new jsPDF('p', 'mm', 'a4');
        var width = pdf.internal.pageSize.getWidth();
        var height = canvas.height * width / canvas.width;
        var customername = ("Customer Name: " + customer)
        var ipsec_tunnel = this.selectedTunnel
        var devicename = ("Site Name: " + name)
        var currentDate = ("Report Generated Date: " + date.toString())
         var tunnel = ("IPSEC Tunnel Name: " + ipsec_tunnel)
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
         pdf.text(tunnel, 5, 80);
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
