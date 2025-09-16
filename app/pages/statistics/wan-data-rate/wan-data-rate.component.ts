import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../../analytics/analytics.service';
import { NbThemeService } from '@nebular/theme';
import { WanDataRateInStats } from './wanDataRateInStats';
import { WanDataRateOutStats } from './wanDataRateOutStats';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../../analytics/deviceTimePeriods';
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
  selector: 'wan-data-rate',
  templateUrl: './wan-data-rate.component.html',
  styleUrls: ['./wan-data-rate.component.scss'],
  providers:[LocalS]
})
export class WanDataRateComponent implements AfterViewInit, OnDestroy {
  colorPalette = ['#37A2DA', '#67E0E3', '#71df9e', '#9FE6B8', '#ff9f7f', '#E062AE', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#32C5E9', '#FFDB5C', '#fd7b5f', '#fb7293', '#E690D1'];
  selectedDevice = "";
  timeIntervals = timePeriods;
  selectedItem = this.timeIntervals[0].value;
  selectedItem2 = this.timeIntervals[0].value;
  echartsInstance: any;
  echartsInstance2: any;
  timeFormat:any;
  sub: any;
  time:any;
  theme='';
  customerName :any;
  themeSub: any;
  inRateData = [];
  outRateData = [];
  legend = [];
  legend2 = [];
  mergeOption: any;
  mergeOption2: any;
  themeOption: any;
  loading = false;
  loading2 = false;
  loading3 = false;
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
          name: "WAN Data Rate",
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
      data: this.outRateData,
      type: 'line'
    }],
  };

  options = this.baseOptions;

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
    this.getTimePeriod()
    this.timeFormat = LocalS.getCurrentTime();
    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.reloadCurrentPage()
      }
    })
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.selectedDevice = value;
        this.getCustomerName()
        this.getData(this.selectedItem);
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

  getTimePeriod(){
    this.analyticsService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
       this.selectedItem = this.timeIntervals[0].value;
       this.selectedItem2 = this.timeIntervals[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedItem = this.timeIntervals[0].value;
        this.selectedItem2 = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedItem = this.timeIntervals[0].value;
        this.selectedItem2 = this.timeIntervals[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.selectedItem = this.timeIntervals[0].value;
        this.selectedItem2 = this.timeIntervals[0].value;
       }
      }
    })
   }

  onChartInit(e: any) {
    this.echartsInstance = e;
  }

  onChartTwoInit(e: any) {
    this.echartsInstance2 = e;
  }

  updateSelectedTime(interval) {
    this.selectedItem = interval;
    if (this.selectedItem != "custom") {
      this.getData(this.selectedItem);
    } else {

    }
  }

  reloadCurrentPage(){
    window.location.reload()
  }

  onRangeChange(event) {
    if (event.start && event.end) {
      //console.log(event.start);
      //console.log(event.end);
      //this.getData(this.selectedIP);
    }
  }

  getData(interval) {
    let sample = "";

    if (interval != "1 hours" && interval != "3 hours") {
      sample = "max";
    }

    this.outRateData = [];
    this.legend = [];
    if (this.echartsInstance) {
      this.echartsInstance.setOption(this.baseOptions, true);
      this.echartsInstance.setOption(this.themeOption);
    }
    this.loading = true;
    this.analyticsService.getWanDataRateOutboundStats(interval).subscribe((data: WanDataRateOutStats[]) => {
      if (data.length != 0) {
        let tempData = {};
        data.forEach(result => {
          let date2 = this.local.time_format(result.time,this.timeFormat)
          try {
            tempData[result.port].push([date2, (Number(result.outbound_rate) / 125000).toFixed(3) ]);
          } catch {
            tempData[result.port] = [];
            tempData[result.port].push([date2, (Number(result.outbound_rate) / 125000).toFixed(3) ]);
          }
        });

        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          this.legend.push(interface_label_name);
          this.outRateData.push({ name: interface_label_name, type: 'line', showSymbol: false, data: tempData[key], sampling: sample });
        });

        this.mergeOption = {
          legend: { data: this.legend }, dataZoom: { start: 0, end: 100 }, series: this.outRateData
        };
      } else {
        let date3 = new Date().getTime();
        this.mergeOption = {
          legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]
        };
      }

      this.loading = false;
    });

    this.inRateData = [];
    this.legend2 = [];
    if (this.echartsInstance2) {
      this.echartsInstance2.setOption(this.baseOptions, true);
      this.echartsInstance2.setOption(this.themeOption);
    }
    this.loading2 = true;
    this.analyticsService.getWanDataRateInboundStats(interval).subscribe((data: WanDataRateInStats[]) => {
      if (data.length != 0) {
        let tempData = {};
        data.forEach(result => {
          let date2 = this.local.time_format(result.time,this.timeFormat)
          try {
            tempData[result.port].push([date2, (Number(result.inbound_rate) / 125000).toFixed(3) ]);
          } catch {
            tempData[result.port] = [];
            tempData[result.port].push([date2, (Number(result.inbound_rate) / 125000).toFixed(3) ]);
          }
        });

        Object.keys(tempData).forEach(key => {
          let interface_label_name=(Number(key) - 1) >20?"VWAN" + (Number(key) - 21):"WAN" + (Number(key) - 1);
          this.legend2.push(interface_label_name);
          this.inRateData.push({ name: interface_label_name, type: 'line', showSymbol: false, data: tempData[key], sampling: sample });
        });

        this.mergeOption2 = {
          legend: { data: this.legend2 }, dataZoom: { start: 0, end: 100 }, series: this.inRateData
        };
      } else {
        let date3 = new Date().getTime();
        this.mergeOption2 = {
          legend: { data: ["No Data"] }, dataZoom: { start: 0, end: 100 }, series: [{ name: "No Data", type: 'line', data: [[date3, 0]] }]
        };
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
