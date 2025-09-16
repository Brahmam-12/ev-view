import { Component, AfterViewInit, OnDestroy,ChangeDetectorRef } from '@angular/core';
import { AnalyticsService } from '../../analytics/analytics.service';
import { NbThemeService } from '@nebular/theme';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../application/timePeriods';
import { AppVisibilityStats } from './appVisibilityStats';
import { LocalDataSource } from 'ng2-smart-table';
import { AppPatternStats } from '../../analytics/application-usage-pattern/appPatternStats';
import { AppHostsStats } from './appHostsStats';
import { AppProtocolsStats } from './appProtocolsStats';
import { AppTableStats } from './appTableStats';
import { LinkViewComponent } from '../../details-pages/link/link-view.component';
import { AppBandWidth } from './appBandWidth';
import { ConversationStats } from '../../analytics/top-conversations/conversationStats';
import { AppUserStats } from './appUserStats';
import { DatePipe } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
const htmlToPdfmake = require("html-to-pdfmake");
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
import { LocalS } from '../../../auth/utils/Locstorage';
import { formatDate } from '@angular/common';
import { NbToastrService } from '@nebular/theme';
import { AppTableStats1 } from './speedTableData';
import { CustomerName } from 'app/pages/details-pages/customerData';

export interface Item {
  id: string,
  name: string,
  capital: string,
  phone: string,
  currency: string
}

export interface DownLineItem {
  item: Item,
  parent: DownLineItem
}


@Component({
  selector: 'application',
  templateUrl: './application.component.html',
  styleUrls: ['./application.component.scss'],
  providers: [LocalS]
})
export class ApplicationComponent implements AfterViewInit, OnDestroy {
  colorPalette = ['#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA'];
  colorPalette2 = ['#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3'];
  colorPalette3 = ['#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f'];
  colorPalette4 = ['#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293'];
  colorPalette5 = ['#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3'];
  rows = [{ name: "Last 100 Rows", value: "100" }, { name: "Last 500 Rows", value: "500" }, { name: "Last 750 Rows", value: "750" }, { name: "Last 1000 Rows", value: "1000" }, { name: "Last 5000 Rows", value: "5000" }, { name: "All Rows", value: "all" }];
  selectedRows = this.rows[0].value;
  selectedDevice = "";
  showNegligible = true;
  source: LocalDataSource;
  source1: LocalDataSource;
  source2:LocalDataSource;
  appTable = [];
  appTable1=[];
  conversations = [];
  customerName: any;
  timeIntervals = timePeriods3;
  selectedItem = this.timeIntervals[0].value;
  selectedItem2 = this.timeIntervals[0].value;
  selectedItem3 = this.timeIntervals[0].value;
  selectedItem4 = this.timeIntervals[0].value;
  selectedItem5 = this.timeIntervals[0].value;
  selectedItem6 = this.timeIntervals[0].value;
  selectedItem7 = this.timeIntervals[0].value;
  selectedItem8 = this.timeIntervals[0].value;
  selectedItem9 = this.timeIntervals[0].value;
  selectedItem10 = this.timeIntervals[0].value;
  sub: any;
  themeSub: any;
  uploadDownloadVisible = false;
  timeFormat: any

  appUsageInstance: any;
  applications = [];
  appUsageOption: any;
  appVisibilityData = [];

  uploadsInstance: any;
  uploads = [];
  uploadData = [];
  uploadOption: any;
  highlightedUploads = {};

  downloadsInstance: any;
  downloads = [];
  downloadsData = [];
  downloadsOption: any;
  highlightedDownloads = {};

  patternInstance: any;
  patterns = [];
  patternData = [];
  patternOption: any;
  highlightedPatterns = {};

  hostsInstance: any;
  hosts = [];
  hostsData = [];
  hostsOption: any;
  highlightedHosts = {};

  protocolInstance: any;
  protocols = [];
  protocolData = [];
  protocolOption: any;
  highlightedProtocols = {};

  adsUserInstance: any;
  users = [];
  userData = [];
  userOption: any;
  highlightedUsers = {};

  themeOption: any;
  themeOption2: any;
  isDark = false;
  time: any;

  loading = false;
  loading2 = false;
  loading3 = false;
  loading4 = false;
  loading5 = false;
  loading6 = false;
  loading7 = false;
  loading8 = false;
  loading9 = false;
  loading10 = false;


  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  settings = {
    columns: {
      ads_user: {
        title: 'Username',
      },
      src_ip: {
        title: 'Source IP',
      },
      src_port: {
        title: 'Source Port',
      },
      dst_ip: {
        title: 'Destination IP',
      },
      dst_port: {
        title: 'Destination Port',
      },
      in_iface: {
        title: 'IN Interface',
      },
      out_iface: {
        title: 'OUT Interface',
      },
      pkts_in: {
        title: 'Pkts In',
        filter: false
      },
      pkts_out: {
        title: 'Pkts Out',
        filter: false
      },
      bytes_in: {
        title: 'Bytes In',
        filter: false
      },
      bytes_out: {
        title: 'Bytes Out',
        filter: false
      },
      protocol: {
        title: 'Protocol',
      },
      application: {
        title: 'Application',
      },
      pkt_loss: {
        title: 'Pkt Loss %',
        filter: false
      },
      jitter: {
        title: 'Jitter(ms)',
        filter: false
      },
      latency: {
        title: 'Latency(ms)',
        filter: false
      },
      pattern_name: {
        title: 'Pattern Name',
      },
      time_created: {
        title: 'Time Created',
        filter: false
      },
      time_expired: {
        title: 'Time Expired',
        filter: false
      },
    },
    mode: "external",
    actions: {
      add: false,
      edit: false,
      delete: false,
    },
    pager: {
      perPage: 25,
    },
    noDataMessage: ""
  };
  settings1 = {
    columns: {
      ads_user: {
        title: 'Username',
      },
      local_ip: {
        title: 'Local IP',
      },
      local_port: {
        title: 'Local Port',
      },
      remote_ip: {
        title: 'Remote IP',
      },
      remote_port: {
        title: 'Remote Port',
      },
      application: {
        title: 'Application',
      },
      pattern_name: {
        title: 'Pattern Name',
      },
      usage: {
        title: 'Usage',
      },
    },
    mode: "external",
    actions: {
      add: false,
      edit: false,
      delete: false,
    },
    pager: {
      perPage: 15,
    },
    noDataMessage: ""
  };

  settings2 = {
    columns: {
      application: {
        title: 'Application',
      },
      out_iface: {
        title: 'OUT Interface',
      },
      speed_out: {
        title: 'Speed',
        type:'custom',
        renderComponent: LinkViewComponent
      },
    },
    mode: "external",
    actions: {
      add: false,
      edit: false,
      delete: false,
    },
    pager: {
      perPage: 15,
    },
    noDataMessage: ""
  };

  baseOptions = { //bar chart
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
      data: this.applications,
    },
    yAxis: {
      axisLabel: {
        formatter: '{value}MB'
      }
    },
    series: [{
      name: 'Application Usage',
      type: 'bar',
      data: this.appVisibilityData,
      animationDelay: function (idx) {
        return idx * 10;
      }
    }]
  };

  baseOptions2 = { //pie charts
    color: this.colorPalette,
    tooltip: {
      trigger: 'item',
      formatter: function (params) {
        var result = params[0].axisValueLabel + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value + "MB</br>";
        });
        return result;
      },
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      right: 1,
      top: 1,
      bottom: 1,
      data: this.patterns,
      selected: this.highlightedPatterns
    },
    grid: {
      left: '3%',
      right: '3%',
      top: '25',
      bottom: '50',
      containLabel: true,
    },
    series: [{
      name: 'Applications',
      type: 'pie',
      radius: '60%',
      center: ['40%', '50%'],
      startAngle: 180,
      clockwise: false,
      data: this.patternData,
      tooltip: {
        formatter: '{b}: {c}MB ({d}%)'
      },
      label: {
        formatter: "{b}: {c}MB",
      },
      labelLine: {
        show: true,
        length: 10,
        length2: 10,
      },
      itemStyle: {
        emphasis: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        },
      },
    }],
  };

  options = this.baseOptions;
  options2 = this.baseOptions2;
  theme= '';
  
  applications_start_time= '';
  applications_end_time= '';
  hosts_start_time= '';
  hosts_end_time= '';
  patterns_start_time= '';
  patterns_end_time= '';
  users_start_time= '';
  users_end_time= '';
  protocols_start_time= '';
  protocols_end_time= '';
  conversations_start_time= '';
  conversations_end_time= '';
  sessions_start_time= '';
  sessions_end_time= '';
  speed_start_time='';
  speed_end_time='';
  
  constructor(private route: ActivatedRoute, private cd: ChangeDetectorRef, private router: Router,private local:LocalS, private analyticsService: AnalyticsService, private themeService: NbThemeService, public datepipe: DatePipe, private toastrService: NbToastrService) {
  //  this.timeIntervals.push({name: "Custom",value:"custom"});
    this.source = new LocalDataSource();
    this.source1 = new LocalDataSource();
    this.source2 = new LocalDataSource();
    this.getTheme();
  }



  getTheme() {
    this.theme = LocalS.getCurrentTheme();
    return this.theme;
  }

  cvsDownload(ID) {
    if (ID == "Application-Statistics") {
      this.downloadFile(this.appTable, 'application-statistics');
    }
    else if (ID == "Top-Conversations") {
      this.downloadFile(this.conversations, 'top-conversations');
    } else if(ID == "SpeedChart"){
      this.downloadFile(this.appTable1, 'speedchart');
    }
  }
  applicationStaticsHeader=['ads_user',	'src_ip',	'dst_ip',	'src_port',	'dst_port',	'in_iface',	'out_iface',	'pkts_in',	'pkts_out',	'bytes_in',	'bytes_out',	'time_created',	'time_expired',	'protocol',	'application',	'pkt_loss',	'jitter',	'latency',	'pattern_name']
  topConversationHeader=['ads_user','local_ip', 'local_port',	'remote_ip',	'remote_port',	'application',	'pattern_name',	'usage']
  speedChartHeader=['applciation','out_iface','speed_out']

  downloadFile(data, filename) {
    let csvData
    if (filename == 'application-statistics') {
      csvData = this.ConvertToCSV(data, this.applicationStaticsHeader);
    }
    else if (filename == 'top-conversations') {
      csvData = this.ConvertToCSV(data, this.topConversationHeader);
    }  else if(filename == 'speedchart'){
      csvData = this.ConvertToCSV(data, this.speedChartHeader);
    }
    let blob = new Blob(['\ufeff' + csvData], { type: 'text/csv;charset=utf-8;' });
    let dwldLink = document.createElement("a");
    let url = URL.createObjectURL(blob);
    let isSafariBrowser = navigator.userAgent.indexOf('Safari') != -1 && navigator.userAgent.indexOf('Chrome') == -1;
    if (isSafariBrowser) {  //if Safari open in new window to save file with random filename.
      dwldLink.setAttribute("target", "_blank");
    }
    dwldLink.setAttribute("href", url);
    dwldLink.setAttribute("download", filename + ".csv");
    dwldLink.style.visibility = "hidden";
    document.body.appendChild(dwldLink);
    dwldLink.click();
    document.body.removeChild(dwldLink);
  }

  ConvertToCSV(objArray, headerList) {
    let array = typeof objArray != 'object' ? JSON.parse(objArray) : objArray;
    let str = '';
    let row = 'S.No,';
    for (let index in headerList) {
      row += headerList[index] + ',';
    }
    row = row.slice(0, -1);
    str += row + '\r\n';
    for (let i = 0; i < array.length; i++) {
      let line = (i + 1) + '';
      for (let index in headerList) {
        let head = headerList[index];
        line += ',' + array[i][head];
      }
      str += line + '\r\n';
    }
    return str;
  }

  printTable(ID, interval, report,start_time,end_time): void {
    let name = LocalS.getInstanceName()
    let customer = this.customerName
    var today = new Date();
    let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
    // let customerName=LocalS.getCustomerName()
    let printContents, popupWin;
    popupWin = window.open('', 'PrintWindow', 'width=750,height=650,top=50,left=50,toolbars=no,scrollbars=yes,status=no,resizable=yes');
    printContents = '';
    if (ID == "Application-Statistics") {
      var col = ["Username", "Source IP", "Source Port", "Destination IP", "Destination Port", "IN Interface", "OUT Interface", "Pkts In",
        "Pkts Out", "Bytes In", "Bytes Out", "Protocol", "Application", "Pkt Loss %", "Jitter", "Latency", "Pattern Name", "Time Created", "Time Expired"];
      printContents += `<table>
    <tr >
    ${col.map(val => {
        return `<th>${val}</th>`
      })}
    </tr>
    `
      this.appTable.map(val => {
        printContents += `<tr>
        <td>${val.ads_user}</td>
        <td>${val.src_ip}</td>
        <td>${val.src_port}</td>
        <td>${val.dst_ip}</td>
        <td>${val.dst_port}</td>
        <td>${val.in_iface}</td>
        <td>${val.out_iface}</td>
        <td>${val.pkts_in}</td>
        <td>${val.pkts_out}</td>
        <td>${val.bytes_in}</td>
        <td>${val.bytes_out}</td>
        <td>${val.protocol}</td>
        <td>${val.application}</td>
        <td>${val.pkt_loss}</td>
        <td>${val.jitter}</td>
        <td>${val.latency}</td>
        <td>${val.pattern_name}</td>
        <td>${val.time_created}</td>
        <td>${val.time_expired}</td>
      </tr>`
      })
    }
    else if (ID == "Top-Conversations") {
      var col = ["Username", "Local IP", "Local Port", "Remote IP", "Remote Port", "Application", "Pattern Name", "Usage"];
      printContents += `<table>
    <tr >
    ${col.map(val => {
        return `<th>${val}</th>`
      })}
    </tr>
    `
      this.conversations.map(val => {
        printContents += `<tr>
        <td>${val.ads_user}</td>
        <td>${val.local_ip}</td>
        <td>${val.local_port}</td>
        <td>${val.remote_ip}</td>
        <td>${val.remote_port}</td>
        <td>${val.application}</td>
        <td>${val.pattern_name}</td>
        <td>${val.usage}</td>

      </tr>`
    })
  } else if(ID == "SpeedChart"){
    var col = ["Application","OUT Interface","Speed"];
    printContents+=`<table>
    <tr >
    ${col.map(val=>{
      return `<th>${val}</th>`
    })}
    </tr>
    `
    this.appTable1.map(val=>{
      printContents+=`<tr>
        <td>${val.application}</td>
        <td>${val.out_iface}</td>
        <td>${val.speed_out}</td>

      </tr>`
    })

    }
    popupWin.document.open();
    if(interval!='custom'){
      popupWin.document.write(
        `<html>
        <head>
             <h1><title>${name+"__"+report+"__"+today}</title></h1>
             <img src="assets/images/fatpipelogo.png">
             <p>Report Name: ${report}</p>
             <p> Customer Name: ${customer}</p>
             <p> Site Name: ${name}</p>
             <p>Period: Last ${interval}</p>
             <p>Report Generated Date: ${date}</p>
             <style>
             table, th, td {
              border: 1px solid black;
              border-collapse: collapse;
              text-align:center;
            };
             </style>
           </head>
        <body onload="window.print();window.close()">${printContents}</body></html>`
      );
          }else{
            let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
            let endTime =  formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
            popupWin.document.write(
              `<html>
              <head>
                   <h1><title>${name+"__"+report+"__"+today}</title></h1>
                   <img src="assets/images/fatpipelogo.png">
                   <p>Report Name: ${report}</p>
                   <p> Customer Name: ${customer}</p>
                   <p> Site Name: ${name}</p>
                   <p>Period: ${startTime} - ${endTime}</p>
                   <p>Report Generated Date: ${date}</p>
                   <style>
                   table, th, td {
                    border: 1px solid black;
                    border-collapse: collapse;
                    text-align:center;
                  };
                   </style>
                 </head>
              <body onload="window.print();window.close()">${printContents}</body></html>`
            );
          }
    popupWin.document.close();
  }

  async printChart(ID, interval, report,start_time,end_time) {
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
      if(interval!='custom'){
        popupWin.document.write(`
          <html>
            <head>
              <h1><title>${name+"__"+ID+"__"+today}</title></h1>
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
        }else{
         let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
         let endTime =  formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
         popupWin.document.write(`
         <html>
           <head>
             <h1><title>${name+"__"+ID+"__"+today}</title></h1>
             <img src="assets/images/fatpipelogo.png">
             <p>Report Name: ${report}<p>
             <p> Customer Name: ${customer}</p>
             <p> Site Name: ${name}<p>
             <p>Period: ${startTime} - ${endTime}<p>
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
      popupWin.document.close();
    });
  }

  async pdfChart(ID, interval, report,start_time,end_time) {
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
      if(interval!='custom'){
        var period = ("Period: "  +'Last '+ interval)
        }else{
          let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
          let endTime =  formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
          var period = ("Period: "+startTime+ "-"+endTime)
        }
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

  pdfTable(ID, interval, report,start_time,end_time): void {
    let name = LocalS.getInstanceName()
    let customer = this.customerName
    var today = new Date();
    let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
    // let customerName=LocalS.getCustomerName()
    let printContents
    if(interval!='custom'){
      printContents = `
            <img src=data:image/png;base64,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>
             <p>Report Name: ${report}</p>
             <p> Customer Name: ${customer}</p>
             <p> Site Name: ${name}</p>
             <p>Period: ${interval}</p>
             <p>Report Generated Date: ${date}</p>`;
      }else{
        let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
        let endTime =  formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
        printContents = `
            <img src=data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAABSCAYAAACcyNzvAAAABGdBTUEAAK/INwWK6QAAABl0RVh0U29mdHdhcmUAQWRvYmUgSW1hZ2VSZWFkeXHJZTwAADf4SURBVHja7H0HeBzXde6Zvr2h906ABeydFCVSJEX1blmUbNlyjZXixCVx4jhOXONnJy+xFBe521LcJKtLViEpUewVBEECRO/A9jY7feadOwuwiLREdYrPK+1HYLE7O3PvOf/5/3POvUNZlgV/fvz/+6CmDSD50A5Qw3HQBqJgsTwIrdXgbCgFsWccMgd6gWIo8vb8hygLLN0Cxu8GvqIAKJqxX1MSGeh6ZAs4VzYDW+iDqJ4FYWYlOANesAwTLPy4oAPU7YmAMhIDpiwE4vFhSI1HQRYoYJuKga8ugv5jJyCZTcGKe24DT9APummAP0eBU6XsY+CXgR5NQOJ3e8B7YwO4buQAdPzbO2jL5DRo2iruCYu1qs4cpilQL+iZxrGhWQviW5NAM4Ww5gPX2y+z72XrpXkalE4R0o8AcFdUgiXq79h3sywHw5OdS5/bvufu5ooVH3c6nNELFUwtlgI+rIC8qw8swQXFy0pPXcd7Gr/Q7cy0DvKwCabJgqWZ79hXO1we+PWD229/8oktN37ub+Z/wQoIUdO8MC3AQkcxoxpkOuLA19GI2NRFYgAEij08qC/1gaOGg8BN1WCk1JOh6u16OB0CHOk4umjHywdXaqoJhmk6NE1HIzQvuPExORqcbRFwHI5BNuiYCuVw8RiAPdfoeUZMBkpCXsLw8PaRAcvmOk6nwO7YtefO8fGJWq/Ha+CLBoW8hDwvKM9naCiPAhS9nIQRn3VOv3jvGwCJBD4WEr8dgEBdLRRsbAJDenv4GE0ZwDh0mIz0b96999DdqmagMTiymqZlFVUD6wJCAI02wWc5YFHEC730nz6vi8IACMOlEOqAIT+a9vPtQRuafNnyvW0vfaWzu8/H0iyEgsGx2urajMfjuaBCgDtjghTLgE6/OhpeHAZgGwHCv5tHlKNtg3jraQCDsg8KVKnt23uO7K4WsxSQcFpQUNTXP9irMgwDF4IKIJedozT4oDkPOttGwKqp/f/DAGgnB9FnukGo8gNf5AZLN99SiEHByVDW5OePje5cdaQnBrTJgUkpUFpa1h2NR1Vd19528nk+D6SisIAuA6sYfxGY15azF40BODhIvDwIhVc3g1DmfYsNgEZvFy9PiLvu2dXfA7EJHQ3AApZnoLSk7HBFeaWq6foF4f0iY8DG3AygTArOB5AurhCAKMC4OTtT+FYOKw5liaId/4/2WLu7dzQNaspCwmeAy+u2iotKOvFpvZMGQNmYhEyHIhNIn3xdoQ1YFBWA0S0kgecXjy4eAyBR2sPB2I8OQs1nVgFX6LbTz2+e+St4nLEv9if3zu5OxCAdNkFOG6AZKtSV1nR63J5xlmXfdgmY5xfWNOcFB3KS4gwPh6VxYJGcqpYBc72V0GAIoFvieR/3ojIAkhnUYhJOmJXPdhnU63ats4tj+vpEbu9Hu9JDkJN0iI1qoEoGfpcFZaXl+zuOtSd0Uwd4GwkgOTSDk0xPGZlpmRBi3XDdzHVAElAUxYCK58BPXe/rOZWLywDIHLI06CkZqAIeYdp63SPNINVnaMaGWFQUgqF0/ltXotOR0mTIpS1IjClgaiaw+D0NdY17m2fMyqiK8pZOtvWKKVQpExY5q6CC8YOGng7Ib9hDY5DC16mpGh35943Y4EVnALSDhdF794P6yTIUw/TrGhUSx2tKKqC4oAw0ScXBCd/Tnz24eCgbIZU/iE5qkAqrNvwHgl61vq7pSEP9DFDeQgMg88lYpyEXzqwmSuDJMXaGww41JOv4FimOi84A7DHjiWanpxI35/8QeAGGR8chHc9AY21tpSJ3fKoz2cvpKK50jYbwsAq5pAaGpUFtdd1BmqH7JyZHwdCNt+zcWZ6D2f76U9fi5CG35ygwLKJSfQl6v/GWjtVFaQBv9OFyOeGxZ18CHvXz9e65X+6MvtwwqSSAQ4NKJg2IDMpAij8UogF6/h6MyRPjE2NviS8aPIYejgWzMwkzLzmVvKEw3pssBcC8PSTzojUAy0kjoTPPIwRYNpxyHAeCwENlRWlg69ZdX2gf3XN74WwJkcCJQouGyIQCsRGM/+iBHq9bLykp21NeVqHlJOlNQ77MAwSOJyE9HoOsbE0F9HcmrXhxGgAiP/tcEoRral4zOUdiqo6xf2BwEFKZntBLL+2594FfPX773I2lcOPqOuAYF5JJGtl/EjIxFQxQobpyRg8F1pEj7YfAMI03NfkSZ8IcqQBKjqKBDfSDuaDsHR2qi9MAcGTprhwIN7psafhaBgCWDLKkup5/bvs3t7zw8u3LVix7fuVGfv68ymChj/XCaFaE6IgKimgAjXBcXV23r6qq9kQ6nX5T2V+DAaiIWFDXq+cVi4t7x7PJFy8H4KdDAPWa1sJh7B0YGvzYwcNtm2e2zNrMOvg/XrVw09ULqkL/DmqyzAmdEB+XkX8ZyBN41P8VByrLazTRnz1/Vyek1MyLvOmwpAsUFEkiCHQcZFp7t8DyIn6cRz2AqIWBwYEVTz35wudmzZx7D8PQ/yvJUtxBOx7gHUtW8455zzi0EKQmZSR/BgQCgaHyssp9+nmkfm3bY2nwdaYg9p1ngD4wDkJKh4C3ALz+ENTmfBBKWqDS714Z8eJFANWA7P1Hgf1E86sawrETHQUvPL/9S3V1M37uEBw/J93OXhwVlhPwQ1QfsKH/jMbYtam4IjD4enVV7VG/N3Cgt+/Eq8UVuxHT1Ayo6pCAFfxgyKp9TgQF8t1DdjIR6He5heCil4EUSjoLJ+JcBSL0dhgbH/+YYTK0v3H0q7df+i1QUOY1N/kg4CetZSQDwPQOjoiSJCmCz+8ymhpattXW1iuieG74t1CuUTjRrGQAt38czMkUGPV5owDqwhsf+py5SBwY2skD43bY/1IYI8/55Fm7DEs7+PxT4C4oIgiKCfqxONDkXCn6jCeB/rauPa27dx+8vW6O+xe3rfmmpGoaCLyFfyPMXoe/v/eTzmhywn302CivGyYUhAqGmxtb/pjJpO3s3yufWUNGA1IgcCQOJb86Dnx/CkwHc0E7yBkIQJGJdzuKtZi4UDzQW64MRgR5MqmrwxGNOmnB+WIkGDhQ0bRlJLImhYNJXlVFCRieC3Mux16a5xKgvYstMgSGEwqoD3aB+76NYI5nTykC1Njfe+SLjN9q/mpLa/VwNHviZR0nX0bPrShxg89Dg67YfYWVk9Fx5/GuYYpHUllVWX2soqzySCKVOMvaaDxmIEuDEEcD6BFB8vEIIG9vkegtNQCKY8AQ5avk40N/o48kV6UjSbesqvagkQzV6RdCyA2FF2xapFPmFLQZ+KasoGdjW/a/GFo844dCTfCxd3XpGVECKRVyT3QDu7ICQNZPEr/mysWbO4+OzmNCkX+/bvGXBhHj0WY4iCVSoKoI3aZ9UTWxWIzqHxjlvD63guTv6WNdHfBKAkiKN26nCy5JN4CY0CEnILBe2OuEzjYAU1RWiduO/kTrj5XIGDPTpgoSnb8K2tTOsmRy0WRumZPtCRRopgGTqYQn2Ze5uvt418qGOzf8S8XMynutd8sKCBELozduHQTPVXVgjqq2sd7/2Jf8glr1T75iiGRU/XlyehwnQCo9CSf6DgND6dN1hMDQ8FgwlRbZ6urK0ZXL1jycRO8/WfsnQIjfQZBT3tYNyqx60JkLMtS/tgGknj/yKaUnWqLgBY3rWYhqWVAMPZ9U0anpOuXJ+GpOZSzp6ZBADAAxIE3roLpZGMqEgy//7ldfv2N2cdesuXOfVSTZRg6OegdtgZyjiwMLY7H0qw6g1lcCq1hQVTDry7F4pj6nR7+M7xqgBR4MxQCHi4LyyiBeFw/bjv6BjI1x+HDvKpLta6hv2llUWDzm8/pPHl5hTKgY0CHVMwHDiffmItuTBpDY19MioafHkN0OyUmIoBFoOMv0ybh/cp7zU27/bJ0sS+Yv3wSSe8mwGgwVmrB1sMPjeeKpDw6Pje+RJDlFQkZAcMGHhWZQ3qkrxAuwYjLoAylk/ZXw8Pb/WQCyd7MGyR7D1H53g363NvKrF2HOHVeDYingCRbhZdjD4nfwTqq9a2iFy+VUFi9Y/kBvf/fJhhEVSeJyVz0UIB1IjCTBfI9mVE6FAAspi2XgIBggGxpkMQQY9PQET3k59QqWfdL7T3sJjzjOSdClxO0wuHPnzjXXXnNNcU1NTcpQNWjJOUDtnHhnr9LDAbU3DA8WP+wK+qq/rLFqka7lvoJ/6aGSMqixNAgcB/GoDH1Dw8AxAvlUsMhTXzE62lFWVVnVN2tm63OapsJ0ZxYJd8GsG39OoOZ/7+bT2NNJM0zL1amGg/zUU6dP75/QW6dlPPGZRf0cV3K23FIVpYBhGCc+QGMY8JhOyEI+flCk9Yam3Pgzi99p4u8SzTDnDw6UrVx4iqYclEXZcIW/WyQm5/9st4aZFnldtayQGbxN0cwNTFrcV66EnrhkdIWgVbIyeb+O6BcQSmF+vQssdwYODYMvPqbMyWazrtkz5/3eNNEjiNpBslzap0Ds8YOgLJ8FDt7xns6TsKeYPXWaQ1unIf6pVRY0TMf8M9MG0+9k8BgENURLBQ1lFceydosV/kylMbQ4VUIWnXb+wNL0uXo0c42ZlS81Fa1MN620EUvtNZzck6g6duMBX7WzkRwDpWirHsvcqWek+QZplCOTb1kazbL2aZmmYemikgUVo7iT4mu3BTZpAuWoEmaqwbT7S5Ijq+R4cyfHcU+wLJuwUP/Lugk5lLMcywsd7b2LXG6PtXTxigfHIxOgIgLMyHqhIuuDSdq64CXe60OA00medbpvT0++rf0gRWugUsbUnFN2m1JeWudTnAmM7n1Swv4EWSsXCATGw+FwZkZpFbRCkKRIHfpE6pNaz8QXpZFYQU7XAIUXZLQcJNvFVZKD+rRnXt0PuZDr6yzHDZ0uIE7mItAL1ZH4B7TR2Lek3V2lCUW0u2LzsczE06SmiKoFDElW2ecJUGgxwOIPqjW0OkzRq5MK4TuJTzrXzvpNLBa9B8EkllUykKPSUBWc3fBk98N1zTNatiXTyS6B56E+7oCioSzoTf5zpB0ocAgCUILDwQu6H23FaegqrbK6zDj4CL5Bu8AR4KyQftIayOTrlAkddAJOqHHQif63Y4Z1qokR/yfSOYdXrukGOFmMqagiVqxc+awO1kSdhp7vYARxd+dXxWcOf0bHicqSHStw8tO6DCIaVs5JgyjnqJEXdn8itHRGS3Ii8tG61uYeUczZxqRraG4IQ8ZgeH3il9vu19OSkOUoSBkGSMhbbPtgqVPWa9OW05aLU7ZuhekAl+ZMGDMU2Ln1sds6io2Bq2685R+ChQIsn9MKB753eGUimQ4tX7L6xyIyI7cpQKsUQn4TzRf0cAwEnHAX7+R5mm1WVbVkX9uhpuRkZEkmnphFS7qvwOmV0SjiEE0cR8N8lnc5niH04YLNBL5aVq2LTsIOccRuQ6bt9Xfnxj9mKhTEU0mYNaNleP2G9T+qmIGKqz0NOTW9Jv6bHZ/RMSYnMaROKimIqCJkcRI0y7SbKzREF83LwZFDBy/N/pL7vzd9/lN3s25nmMWQQqOEI0ue00/u/7wcywjEgMblFEyg14q6YhsldRZNOM2qT/s7MepRZCMvc5OwLzkG6Z07Nq3duOkbohRNpZQTnsOHji0pLiyO1NXUb2nKuEGcjEMOQwRZA+BxuyHo8q4+vu/w0giv+0TQWE/IJ+yL9jkiTnVIKVCUyeGR+ezhieWzlAAUcJ7LIej+mLW77UctzVd8AY0ncwEawLTGo84onJAhk/HCe/Uk6KoBAYcLZFmGzFQrFEsxoFunumJY5HXBgB/mts55bs0ll35TCHgPBqMasAYFucO9NymKCknE4XGc/HEtA1GNwLd+cvJMstcQD/geCn7x/ONX0vNq33f73R+614zFbYmJKO5OTESb04aMn83BhIrH0HOgmtqUEM2jmR067KiVNwC729Y23el9jgCO8Qk4lokCOX0xk3E998zzlbPnlad0il11/FjP7HUbrv2uKtDRssMqDHWNQeiKhsKR9q479nYcWjVEZZmUi2qb4Sqla0bNmWOJ0SC/rva+lpaqh5wMB7t27SxjSks+CO2Jf8ymNZ+aigvbn3nynqE6x+Q1t938FcXSL4j9BNizPcU6Y3UtZSd4LDvNS8oauVwOGhsbj69cf9nTgxNjcjaWtGqqKwyv129xgmDJqWyCMszjqVSq3R30TZSkAGpdTjCKHc7MQORyg2XQWyWI4cSH9QzI6PE0NU0p8rF6kpGgU0/DoJigd+7ava5hZvP9s+kCxecpRIZhqGlLycW0LKIIGoEuQg+XtpdBewz0Tn1qmqkpCkvlQxj5L8mqIFG6fS0GgtgEGo6OiMajV1sWbbXMqjKu2LQEfvvww1crpuW8afa63xTuk0zBHSoRRfFv7/vx9zfGK9wDyIIePTzcfehDd37w6PJO87872rdvui+63Xn7DZ/+NyslgcxrIKYz443FJd+a2VrRmNhz4qPH6Rg8Kw7A2EtbLl939aavpDQkmioDjlczgqnCnMXQ7wAHOCPTd5oRWPlfSf6cTA6pmPElwe23lC/8hyrnIsO8NAjOoM9i8D3ZaBrkdSHr11uegKGhITuf4IwrYKaTZK3aIj2SrtSQS8jorTn8G1nkgPrPnqDTA4qEiIOeDizDwtGjR+f3neie52hm93p1FwQ4p6aVeA6HO1ItKd6AQ1QUdtvLoxiocPpgNhuAQo3Pqxo8LksMGI3jOPKXTiVmk0XKrmVZKA50e8UNAYmCYEFy8bK5fZKZLNj+8q61s+cueKixpLqd2dXx8R9t/+nfd5VTvXIx/a8sLe3xhTwTm4vXwhW185nIU0+veibW6Rorovsbauv2EeQJ51KwpKAe5mVdFt/keNTVHb9p98RoKGtoZm1d3f6sKoErrUNJmgaJpZtQJq/GZwDDZzFOxGGDox7CAdEtgQVnXxSErghYc0rfIQ7wCoO0qFOoQGK0gTNdmrTqSobltQHBY3CcB9kZa5mqSsnxXNzvrj5y+wfvtG7Z/H4IpFAFJJGVCxwoW9qu1SRVkE0dRIz5MnIAuyGTJoVXNARkkByaApmwgMmDlxXA7XTC5ORkbXgivGxm6+y9cVkEGt9Xfv2q/96zZ/c1h+Vxz35zEuKZDBCt70HodTCF4DBZe6EkCSdkcrvpFOzKjoKCBNXObE41C9uyFg2AZzlj/vx5TzEMre7Zd2DjYDxa+8/zb7lv5Pt/vP9H7S+slxaUfU1Nig8GC0tTuckErFq4GpaYBSCORmaJqUzBMSUKDTV1R2iaEjW8pqocDxW5QqAFnFKOS8icQ+mQJqG+sbH39js2/5dTsqAxygDj4ans0eEvPv74Y+9/GSYM/7KWBy6bOWs3DoFhotKxusaB3tKPxzh9MQgFb2W1gT1r3q2zrYDD38t4N6h+HWpNL9wWL1tPb+laN0iCw5OWRYgfsZNeJWZMxjru2/SZuz+fk2VDyKikHoPSj6XVE6NrDcukFTQAggwSQn8/m4UeI2VPVIXDC7WaB3wI4158+jgOPA4HpLIZqqur65KGhoafdebEzBVNi6HA59k98y9v+PijP/juN1MTUhHPsJRJAzPPCnEzUWqiPULCyIFC0IbWoQ/5i4yT7+EEMAzDMihTp2jaRN5houdpK1dc8vAH7rr1G96CDJzYNrRsvqfaoJ/q+qfv5LpT1e+75HotHDmgJUQbZfweH7hMnJxYFpR4ujUhpv1DGK7WNc3Y+eyWF0BGWbvMUQEbF64DqrEEsjs6m5+KDoTGXHrq3z7/uU84XM5hdSIN43sHwBXyz3vm6O6l34djuTWbb/wrKi7+Bg+tURgm5dEIRB7fBa3+SmBYi9JM06PoqmTppm6i6vG8vSrAOqPqxxkM1NFeKOWd0KD5iL6mOrUoQyDcjq9TuvvBRBu79+Htt6ZKHL8cT8YOX1k6B9YUz0AGHZuvTSTrVHQ92UL4RwLUxaTgRWkYsjnZhnsDpXU1OIFB73WSgQYe3LxgK4rjnZ1Lb775psYFC+Yfikg58Gum5fJ6/vf9H/vQ9qGR0XVhVWRDQ5kVV/W7PoBIJEzi5GdNBcWbCXYdyw4zef4yp3XO/hnNLY/jr3Gn05Hxejy9M2e27igvK4VAsZ8rb6CCuRdV/6/l3timz374lkg82jk6NAyZbBaW1tXDX8zbBGlFBDw50B7bP3coGfGlMRQ1NzXtdSBi+QYz0DJOg+7mwKlDYM/WFz/5qNGXuumuzR91O11bgWyYiTH9WCmGIjY1dniu61s3X/mRA6gsjhwbOWg3njp0AD6HXIjwLnQEUxNvOzjaG8gpjl/RupUNKgysAP/blAegzo4JZAAH0MqPixHYjTALueN2pm96UQVNSApi64ichFJnsScajaNUUMFXWAD8zCpIPrrjCtTsPhJ/iYfEQYIOPWorCQ/vgKwmQ5nmgErGaxPNLMZmP4YBN4uhwOOBiYnxmrHRsdaamppDYlaECFn2bVjEm0eQS/yClw1YW9g8UpVUbhoYGxFssCR5iimpmo/zlB0CFi5YuL2yqvor7UeP2N3AYlYmHgbl1Q54cdfBjc/ce+jWvfu64e5P3PP5xsqqTgaPYdQ1giQEodzhB0mW8HtRtSBKQVRsPpGdBEeBf9IXCh6rSbPQmOUh7EiDJaoN2x7/zTd/OrbXueSu629GY36ZqB3SSFxnhKCOKYUTh46GqzzCTwvcAfCWFIA1oxkq3EEI5iiIkvMmmVRFv+Xhbc/8NHVF02db5i/Okgrt8iP5nVlZAeVS2npTEeFPhIBTP5DBzDIa9GkpiCPrdqKEM2jLYr2cypKUK9qApqlIpjUr6PHrrTNnP1vbWH9kvr8KVpbOgFQqDWrv5BpNN3ji/ZKhwhiIqAKQBaOnk+JTa6BM3ETVCgHKyaYpGYmmmWf0PAcuhxOSGOPbO9rXNTY1/h6/L9eNny/2OEFDjkF26riNaYQZupsaM/oMKp+wzGc28xmbMxAtl5PcNTXVQiabVkZHxmHuggrwBijYvvtF70NPPP1Jl+IJryucE/TGVW+lJ0Q1La60qGUYXxREu12DkBydsMeEcQuFajxT3SmGobCx9Fit6gq7j4yAUFAaEofGLntsyzPXPNS+PVl19bKrfMHQcC6ZhCrwQnWGA82BxijQvCsqB25LF1jum5ZmHfNrJHrlWvBHJGR/Jlkg6tUU9Yate7fd99Rou7W+evX+4oIiMDvHbFQ2TLM+2Tk4w13rfYExLOS5BuT3KTozc+oSnAEXJ8zjeCOL7znwyvzNuVWANV0dsmx+bpBlyIRRI0yYsg4LFszbUl5W/pOJ8KTFCwIVnpjQorGY5ff5tVmzZu7Nqko2NjoOqVFUDX6hQZ1ItJBED4n/WUsFBH4gKWAKvdjkQL3txlv/7+yDmZtH+4ZbGA5JGRqGC+Wcn+PBhU9yYXv37dtw3bXX19TV1R0nyShJV4AfZ+E6ugZmOwsgV0DLzCCnTqek86ZLT2UGTq2dJm0sxIurq2ugqs4Pyy5pAp7nob29Y1VXZ8/Kzbfc+JflQ57ijsTQlSkx+xTNs2GDtLZhzDcOnAAQWHuw+ICnOZ1KFp7QojCnZdkLa9y1gZf13it2TfYsmgxqZqSQ/S0VDzxDiSpYfsPOkNaMmSBSMWBcgsOKix/XwqmrtjLDbOlE3Vero8I2TVKglvORZBOV87EeCLpmH4+Neq3q4J5sLjsuHRmE0kNhcNc0tg7uOPjDn43urPfdcclNlKLvGEtEoXj+eqj11gLpVyLFN1NSN/xx57aPj3Z13SC4XcNswPNASUXz/9AMM36OauBpUDIt/07LBdBTkIqWBzTLHnJ63A/KI6q9NRqJWyTvjpAMaRnjLBLGOe4K/B1ndzB8uZEQS1G/2+nahKXAiJG1P2fioJSXVY3MWLrgh57cQAHVN9TCWbSdTHIi7/AjHyDM3uf2wPj4eHn/QP8ChmWOk/V4DKLEiiEeyiwXoqCKv/MSnrOSLxfkp956Zal6uoKIbyJr+q+4bokNFf1jx53HO7s/VF5UOR7zHn94ydK79PZnh3bkRFEKhgL57hcnhqO5dXbplxSijBPjLRPxaEmOp6AlLcx+7KXnvjbKZcN9A/1b62+9bFuFwyl17thvn0tGlWFD3TxgOaddITVzSqneNvS3z/W31T5UGMl93FiluzIpUGQZCir9tvSnnP7JlvqmvS/mHjED1WXHnAX+cbp9EgSLWb1jy4v3j3X0tPxBbdMat9OL0un0jksXLYXakgrQUF7yLid7cMfuL/QW6plksfuPRyNqUNjTfXmFs/CL+N61BQtnfBJH4uh0ge/MIbLgnO1fpNg2PYgYU4Xaqmq4dPUldj6cTLzdE4jvKcDJv7poJpQGC4GqKQQjnLpUy8kOsqpOIulfyAGSNnsNPJGVs+bOPlCg0CPBhoqHeLcjTVCGRwNA+oeKgAMvgyiA30HO6cCBA1chWXJXV1VBZV01+BY1EShFOeUAxutQgGOMaTs+o4f1rK6F/Isc7YCQvxBVjqux/UjP+sWL5/3upvX/qiiMbdH7aZq2U7YEqXwqktO5teCaVQWeBQ3oOUzTcDoikBxDxMrpvYXGbyMu8z88LP80eiTaum6fhIwh76r6BXBpbSu4qorBWVcCToejJdI7XPOU0Q/BuXVPh9y+I2N9gxDB8MLtHgF+1zD4DkVoYzC2pDM9Snuaq9rW8dVakSHMOeKXZw4Z6VQUQyVqMFbK5AIjo6Mwr6YJ6mobwXSwfNdTL/3oF0e3XpcIsT8vv2zBjxZev37z6k0bHnEgkh3t6lj1vZ/d/6VXzwOczE7l1bI1hQLkXyJBCkJBq7G+nsRTqED2/JOf/9z2aEnFOcAvKYgbEEdtzHicZXok3UwSLjICUw7/HbYyCN8qYFQBB0Jv04ymHWWNdaa3gXvR+8LeLvl43xKyFp5jWHDbYYCzC0skB3/w0KErPuVwlJaXlfWqaDyqWwHPBDo+hg3GjTbmwlhBtodh4axuhrMuE43s2InjsLf/kYIAV3UfaRwoKHH/Z39vFzgRiqmTewtMpcYnkctMdRWzOZXRY+mGHdEeqFoya7dV7P1nb03poNTee7LSY+c4DNJgo0NhxIDkSD/+zST9BBw7nl4+lApTo7QENzXO3FNeXJpOpdM2irrcoXwZPaMWHWnruHwsQGlXiY62imPpprZSpnFEM/6wZl5rQVvX2DIBcbmjp5PbvP5auO6K61Hq5mjphfbv3vvEr+9yfWrdPUgVE7P2Z0FUAuHGFfW/eqxt8NoXhw8zSne6/GwOMH2xNgKYpwFo/l9yctNZYo/Ha5SUlQFZHEni82f+9u/gO9/+Dvz+n/8TJ1UAkXUAL/hB7RxdrE6mam35h96fRvifRAVgIKTqaCxlTTUDq6SCvc6Hj9DJXE4rm1H7qNg7vkAgK+JRDki6jijA2/rd53bD5MRE4aFDh5ZFI9FeYlReGWBR3AIN30tneVWhZA9p7jh9/wxritxQZ7Dc/DPg94GDc93e3Tm2snVu82/K/K1pSZFBOH3HT1JS3tqDxn2q3sG7neXx8XBVlxGD1Suu/kVTTf3gqRU/+S9KZdLw/mtvhEvmLLZXJpH2AScalS5KvviW9st65BiYIXe8urzyMGmrJxtDLPJXA49hgpS7IauW9Xb3LqSqQnvmeEuD/YI0cyJgPblWrY0GeWYMHR0cGoexQqbKi4qhsLoKIvc+8o97n9ry0S3shPWFOa0vljj94D4qkwILI5tyzR9T3ZRZV7z/Ux/96D/8iWIQnFYMOtN7pgeQeLrb47FK0QCI7iWPouJiePqr3wc357AH3G4XxwvSxxPLtFS2gMBkDmVjDo1AQOnlRK8mq7XWKIW+ljH6n1VXNqNnRaZIMetDhXX0RC4FvVIUEnoOPCaGAkQAp2C3acGOHTtu2Hz75j+4Bafk4pEs1rhAQ9zvEDqKHSdYn90PwOYngjLh5LWcHtZ0/PK5i0vh6YM/8hZ5q++MTPRqTXPK/0WWFfuqlXI8JlkfRiaVHCMmntpviAxPzqgcjE6UpwXKqq9vONCEMpHI4rqKGojNm4TJaARYlwABpw/8ghuJn3Ry3QUjUqH0eGzBUSUCVXPrjvrc3qOIbKAiP2qt9YLG4nvJRhEj0QVhMckUu5iyofYTHzZuv+zrzfObhrzbBtEzFPxqe8GJVV5erjkFB2Se3rM68+zhjz4e66C1MvdA0TN98aSULdSXLFvSdaxn7cHssLvyQxuvh7GxbQ5OyJ7DAKarZhac3rhLkjwkR2BMeRKBp3AkbJCTFrOnlkfVsvUgT1c5yeCzTFDpDy8hxRaZ0WwCOEnlYExO2xm1Gb4Q1EvO0N5du68k1USi1Ykuz/KWbSg6EicC8y4Lw4CFPAC5AOEbiABrb77ppmIn5xo0FQ3kyYRdCOoqbF82yyx0EGgnKxROj/9nbB2bhzPg8Fgcy7cM96bmt8xp2N1ctKlH07WTXEZAmUm2X/PFdDAvnXWqxxTJIOwfqB0YGax0lxYOy4oSjkSj+dwAomEinYKUmoNrmxdAXYyGSO/gqbEk+ZKYOC8aCftO0Glorl9yaO6cOeOJVNK+AQX0ZxFpsiQauZSe8VWoB5AXjFVnrlv/g9I5TbshIdvSGZUXJ2N4iRk5+dOXf/jEX192C/Q/+fLGyMhwzT4KDcvys6IqfTthSMwPdz7eV7RqzgMuc0abODEBGn5ON/Rz5AF0g6WnCiN2K7hdU6XsYg1GPxBJHh0Hl2EIg1az4bEJyEm5U7C4ahmQ1ZP2WDs4UI6PztWGo/NUtCZysqQA1IecakxK29W6Y1oEOowJyyEgNZlaX6LmUAFrGveBQCs0QTC/1Rt6q4/LSy/CA2KxeGEqmZqNFzJI6Sw4kMR913Uv5wXvZQzDKmiowsnSr5UvNOWTQqeQTCNr93AyCrzlH+oa6WPnrnD8a06ST6KcrklQtXw2lJB2xVcsLLUrlhm5aiQZoQJ1BQN/fP5ZSSPIMaWcSKJrYfNscAYzkI0oZ2zWjMbJUqncgsFMFFJ+WqwqLt05NDwM8WwaNi1cCQVuBr/bACst+aOP7r78xXQ/JJcWv9y0etEvkYNC7YGIXUTSMmLt3vQQVC+dtau1bsZjg1sPQHpgonhSz0IGmYaoSdyuQHZPUWXZ/1o7EhGSaylwesHjLQIH5HMrZxmAKIAWj6chZcqQReaaY3V7X5oUxu9jagwUottxFB0OR+7SNWuOX33lVXZ61B4w0h4+ooFu5T2IxovQRqLL9IRYQjZB0BW0VkaGMV20ZTlBmZKSkolAKHj/2OR4xO32kH3ZIJxNWH9Zs2HT3AFrU5YzIY5qgUwh6cVNqZKtGpg8vffY3AShXi8kmUmYo9DaGoZlY6guysnkkzBEbJh0KZ2+i4emmXR1XRH16K7v+gW17NaW2XU9WWVwG4G96akitYmgzNnfTDqhzpSTqDXTYtWEmgaFdkbWLVqi2oY/3S6O6NHEh8A9kARxIm6Xc08ZAM0ZOWVhlxwFb01Rb3VZxaHDXceQvyigtiwAIw75ncASUuPAwED1Uaco3XztBx+8tK51bLS9G9C8obK53vXIfT+9q6uG7li9YvVnFdoQ3XOqIT45mSESPcAIMMlT6uoNa++fDIcl5+wGEDIWLPCVQEPTHEh5KRg3xLMNwFjd+Gz3Dw4vl/0c9PNZ6GHSIOKkJ3HgJ6QM8HiRMmr82pkzj9bW1b84MDSUXyJFSqloB2T7tOlxYpwClRgcbQ4noyA6KdhrjMMOawyPk873F6gazJ41a+/7N9/+pe/94AfQ399vp5I/vPEmuHv5tdtf+Jf7Nol4sRlKhRNCBtEiBjlVBbI9O1mJg59PqAT+nWgYTUhy2uByRIugmBaTZInXhFOGQTYL40wORrUsTIoZlHyMvRZBljQoKKP1IrHsjiO7IgVN8wo+Oyv0oTPins5YUB3lMF6nQXrF2n3WKThzsVRxHK3O6/fGrt94pRryBU7CKrk+sjAm9uRhYHeFAbyO05YoUIykKFXjGAot1hHROWqozlMITeidXiR/uguvaXcPjd52WUd8BKzqYHdlbe1TmY5hKPhjH3hqS/mXXtj2vd+JnWrp8tmfzGXFQyairau8EOiKYA/KVn2uq5R9KtJT1XPs+F80Byv+g3EXgU9ErxtDg2wKQAbRL2gyZxtA6SWtP3UePHTDrv3b53YX6DCSyQJZG0isn1g4WSzp8/m062+4/nssy4SjsagNhyRetvhrgZ/Bn/QUzu2ytLHxtk4pDN16Bp5hRmAkl7arijTk+URVVeWBSy65BLZu2wZtbW3gcLvgL67bDMFg6EjhhkW/PfbrR943XEbBfjUM0WzGPgeyugiRI4YysYOQPcRxeLDte0V4yFsZljuUaypqa9/eVtOvpOlRjwb9uQTEcmK+hQ2NFWWnOXNm064n9//AYJXCv6+oKY5l1bHfi+KZDcgaa9lr/JxZxu5yPiMn4lALVVEqp1FrSgOTq3ORRKmD5XoJdJ+aaAGsjASZRBIo4xTckrv1yJrmJxtCZE1VcsRkpTGCkxFQ7QQb21wKbG+YSWxpW9dpxqGkpfbYTDY04h4RwVFW1LD1wK5/3Q0Rhza3bLOhaJ0eDwtlGfTo3gFgS/w71ZBjqGbYUd/qK4VjT2z9zKzLrn5BPNjX5ljabCtk1qRIJU9CFaadZQAsxw/UXbvqwxYMfevY7hcvN4xThRSSYA/4/cblGzZ8uay84kHSEkbknz0gSKjIreNcvONU8YVnoXr90l/uPrR/zRNPPXDzkJEPFQaV37ZlyeIlOzZsvOKn3Se64fJ1l0NPby8cOnIYkhgLgx6fXrZ09uc9sV7fjm2PbYpI4tRKHCB1e9i8+Y6vlJaWjZPeocJyCro7YTZylyUs4/xvKljw9eL1C0Ze2v3HLx4eHQIRiSdBDRK6iIeievjJhvUbf39oMnxFV9tEbWmt+xtl/PU5koE7nQpLLgT/CRH0CcNGnDMQgBdCQxOjJZ1WFJbOWrbf7fPG7JXSp/dFmnkUSBc7gPachgA0pYtZYyQniZV1uYLZixOuj3oEx8SIKcdMFo6aw/EMVxYojfSPLDvhkuUmZ+j5xuMiyOOJjzw8emTTRKWw21HR+DO2uzumoMH4PB6Yt3ABJKQsFIb8HeGugSfbThz7qyQlApvWyru13b9urK37JdLZwbCZi+kupd3p84r6aTL3VAjQ7Jh/sHX18s1l82eviE6GV05MjM9C4scWFxUfqampfi6dSb+Ek6/6vN4zvUJH4kK6eKYMgMRfZLyJ1ls3fOLGWv7pw21HrshmMsUetztVX1+/df6C+b9HNBkhnldXWwslxSUnV9za6WZdH6xZMueuW2v96/v7B9ZKObna6RBGW1tbH583f/5TBGpwXmFb5w+RksM1POuIe9jiPe7W6rBHzn5tdfFVe4SuY5v7+/qWaarqCQQCA2h0D9xww62/sPhENhHOfbmwJJDTrPjPFVQbZ0hEnobCNhFyvSIMnWOLIQ/nYJ6bOF604NqNj1x50w2fxhifPGPtK7mTWTIH7vJicHzg8jM2qWJoRkqlU58TUoe+Pdjbs+x/nvv9lxduWHNfSeOMXxtuXtL2jxPkWDEZizpTvBlZahbW7Dl84Gt9lZyIYfkbVdWVhwxSzDDzRS6yR4OzLASG5CAKxFxw17VfPiCPskNP/va2E1IsNDiUa1nolW6dqQg/9oQKtjsZc9Lp4AzLMM7dD4ADjzqdD1dWVj7KMezTiqqQ0ipVXFwsFxUVqbF47LzLjMSgXG5XDI/145HRsd/gOLA+r88oKysT/X6/qaqq3WZG9DOZ/NMbJEkLOBK5cEVl5YOimPtDJp3lPG6XXl5RkZse7KY5Ptg/iVIBYAPHOjoKhdkHWL+ThCQ5GAo9EQqFtqJnO6+79lr2gQceVMrLqpImE7Pahl64XMmZc3mv+jMD1IFX3uaFSEtnbSnw9T6bAL4yk6gxbE/zAvctNQGuG7ElYafB2VdsjIHKgSHZy5BwZsc0jbrEVF6uaq6/+sqP3Vnaf7BdG0vHxoJuNsuhxHNVF0PsD7s2DuspZBiKkA7yoHLcL3KUMcy7nDkgCuH0/kCSc0HnI0+yM7oj4I1TftdnPvjhu77t9QeLs9lMet/TW6LllpJxspTEWFNVv9MM9qxU8JQHkklR8eJUIg3JRRrG698Pzy4U4bHws1m7+HPq99de2EtgO/9eaepp/07uzcfxFORyKfK2hehVdQ7O+z+C4E0rctZWLla+V0BEmxJRYdiNn54gEru6ABzsUT/nDblMlYr+ZHHpR87aoYesO3CJKEpU5pw7zFEMm3b63C9ozKuMydTq2VduV2+PvWHnPGKhglAsjBCekRN2GxytYxhhGUHsHVu5Xx6DyiXNL829cs1Xjj7zkka2sjmfjSPJ96ExSN4Cf19BMNhHJDwDU1L4T3z8PbWqkVwDL9DQNMsHj+76ESEhl7AMLznowgMelz/GUTzUrl2EnuCxuYkiq7YhLV/dCus3LYZDJ3Yst0x2mQG5P2hG7sifRC8i/aY95RxPcuw3u+UB+byKKstSdViQcIGjNwHZ/onW+ES4/jgktZkNTdvSqbRGtoEncte+I9l5fue0s53PTazeU5tEkZVBdTO8CK+23RIiso6l+a5ib3NvaXGJphPSx/HQSXUASevWN1VCw4xSWHbpbXYSKxKOf45iTV61Ej+YE7pDVWTlnFYm0SbGVLfdXGq9xQsASVWV9COIigS+ohCsFaqhROFAVLNIOpOXjqbjfEqwkiWBwn379uyxN7ny+5wgpBykDE/WO9pISLKWbwSV33MGkK/da5AxciAgoc5kRGAkG5sbaYppdnC+nys5OhqJhe1KJcIoSUPDmrWL4eb3XQoSSkcFP7+3c8tyjJjrgJUfw0HcJQjCn54kspZAo96Ud5NzeSWDJF5MVhOvWLAUKlxBWLt2LtQXV4CoycDhOUa+9cilw0qKUpx0rryisnv6PgTkc76ZDcCh5reyOSgtLbUba0PBoN3V/GZuksZe6JOfTqNSqC+H+QtboLG5HAT0CD2fnl2BXs042YJOnzcwkc6k8nk6hOfWxQ0wf16tjQJ+b4BkLOlIJPbXSH952Yrfu7rhL1/Vdew1CRISK9IJRL/+yRfcTvBxnrMUBPlbCV8Kqy9ZBSqeGykXZ3OifZMLV0YPsJPZ2e3SOPgDLqm5qmYyLKbOmFjy+aJAAdTX1tkVW57lYSg2AQVuX75ae7EZgCjKUF9fCR/40BVQjcw8k86hZ5nwg8f/jZz3So7lx11MSV9JSZlqkEIOQQtZh8YGj92rQKraDM/AvmPblqMTXWGw2adBh12vierkphxuGlj8LtIMcr7uRRpPKUkDPoI6nLRknWNSTEuCwbEzdxljHYK/96Gt33/w8JP1T0t9UJMsrhg7cOxO/6IZvzDVP7EjKSooSVNgIDIGpd4QKIb23jUA4um5nAy0SQNHcUAbFGiyAUVlPmhd0IBnqcLxrhOnL1ksxKFeKLCuDg9XNhyOjE7BrgnllQFQNenkRhdSRuTHJsc+jpJPUPT0f6yo+ZT5mnf5xj+rgmWn8Snjdbm/XWV0lnpAeR3cgXE49QP+3A7xutk7r2PmxCv9RYroZcYXNTbYSPGqaIOcJ0NpIFjv0RBAJimZSMOH774RwsEJiOQmQa6WwF/mhpCbhZykQHfP8CsXUjaT9ISLK/iZ2+WdNMhCS/yPbO3mdJGZt+/obWcrd7Y/vxyN6xqDTf+eeH9FecX5nRd+NpUesxtXznsRJ0nO8CxwxQXAvI5t5AXBITLNZd9tkbzAofEHCwvA4RQg6EdjdqqvAVaoJhTkFm9Q0L3rBkAm/9OfuRMKSxz56h1p6KB8+TtkkT0HzuGt+wdhMZIfzU2XdzidroQ5Ndg8RxIjLGgabQv6jp593kg0/neIIKamSN+647LvnLefEDKZfiOrd4lMJIkZ6/w3ASb6nSIVVEUFcimE/PEce175F+tN7kD7rhoAuVhfUAdfIZIYY0pbv8KQmXPvtHoZzzn6Lc2ZRoZskcHWUCIWl7rA7eZsoyHHiqcjGyU5tyFrTH7r/Wv+/Zhhnv/NHQ2MvcGWcoi1D4FJ2sHeS5v/vScMYMp0yd66ySS59fr5jfAzh+4nedcmJ+dt5xhXdHRi6GRSprp2FoRChagSDNh+8AlPOBb9nALxPvz7997IKdLMxb2b/rtqAOTGS5wrAxqVBS33uga6BuN9EU/7hiyLnSRxQpY1mD+/EaqqSm3NT5aVx1KT9yhGeq6q5z5w2+pvht/Ird2ti2EXqAvRAAhZo1gNPCEVPd953p97bNdPiKXMJazMULmwK+hK5xPEqt0eYFoGSEoWXjr02MxYIvrXkpb4ww2Lv/yQdFrr2uuDAAosy/qzAbylyI/jySFZ8wVJ8YPPV1/O/0Hgvx4JosExjslQqEAhHh8IAJSUkmSIChkpwk5Exr6V0xM8GsQXTOvN3ZGBVNqoi5UAvCsIYK8IUoEW0kBK8fD69g4mBlBG06zKmZ7JkZE+ez+i+QtmgstN7q3LwvYDz3xM1rJXakbunltWfm3oTWpU8FYVgjgSv2iR4B01AKLoSNd2fXMIdGUq4/L6xpVogiKOFWKmwajpVBw4XoacGgRZ8cDLbU8uQub/j5KW+gO+76ccx7/pc+ZLgyCOxuFipQPvmAHkFxZZsHRNBVCcCDnpDa1rJ3juYWlWHhsNo7a3QNIc0JIphfHI8aKJ6Mi3JTWtmqb+D7df+n/Ut8JrLd2Ei/nBvjOTn9flt9+9ErwhBnJy9g0fygYSy6L83gDHhiioqnUBTrzQNXT0m6KSXKabys23rPx6L/z5cWEYgGHk26q+8s0PQWV1ka3R3+hj2xFSpoFJlJDzC8uEsmVLauCl/TvdyXD0G6qh3KkZ0mc+sum+pymKfkuNN3ruLVT/bACvLffIbt00fPvbH4GGumLQNAPeVPE6v83qXgfP3+UvH/+XI91JOZKcuEPWpPUmJf/TPTf85F7Sa/jnxwViAKSc+75bV0JDUyl6kkE2835Tx/vGPf+lf+G+v3k4k8te3d2tX5NJmT+mnWrcotS/WNfy2Z//eTrfgNB5L8mbv//u5dM/kjss34nPOfh8BJ9PwNu4CfO//9ULfzaAPz8uzsf/E2AAawMvyz7sn8QAAAAASUVORK5CYII=>
             <p>Report Name: ${report}</p>
             <p> Customer Name: ${customer}</p>
             <p> Site Name: ${name}</p>
             <p>Period: ${startTime} - ${endTime}</p>
             <p>Report Generated Date: ${date}</p>`;
    
      }
    if (ID == "Application-Statistics") {
      var col = ["Username", "Source IP", "Source Port", "Destination IP", "Destination Port", "IN Interface", "OUT Interface", "Pkts In",
        "Pkts Out", "Bytes In", "Bytes Out", "Protocol", "Application", "Pkt Loss %", "Jitter", "Latency", "Pattern Name", "Time Created", "Time Expired"];
      printContents += `<table >
                <tr>
                ${col.map(val => {
        return `<th>${val}</th>`
      })}
                </tr>
                `
      this.appTable.map(val => {
        printContents += `<tr>
            <td>${val.ads_user}</td>
            <td>${val.src_ip}</td>
            <td>${val.src_port}</td>
            <td>${val.dst_ip}</td>
            <td>${val.dst_port}</td>
            <td>${val.in_iface}</td>
            <td>${val.out_iface}</td>
            <td>${val.pkts_in}</td>
            <td>${val.pkts_out}</td>
            <td>${val.bytes_in}</td>
            <td>${val.bytes_out}</td>
            <td>${val.protocol}</td>
            <td>${val.application}</td>
            <td>${val.pkt_loss}</td>
            <td>${val.jitter}</td>
            <td>${val.latency}</td>
            <td>${val.pattern_name}</td>
            <td>${val.time_created}</td>
            <td>${val.time_expired}</td>
          </tr>`
      })
      var html = htmlToPdfmake(printContents);
      const documentDefinition = { content: html, pageSize: "A2", pageOrientation: "landscape", };
      pdfMake.createPdf(documentDefinition).download(ID + ".pdf");
    }
    else if (ID == "Top-Conversations") {
      var col = ["Username", "Local IP", "Local Port", "Remote IP", "Remote Port", "Application", "Pattern Name", "Usage"];
      printContents += `<table tyle="width:100%">
                  <tr >
                  ${col.map(val => {
        return `<th>${val}</th>`
      })}
                  </tr>
                  `
      this.conversations.map(val => {
        printContents += `<tr>
                  <td>${val.ads_user}</td>
                  <td>${val.local_ip}</td>
                  <td>${val.local_port}</td>
                  <td>${val.remote_ip}</td>
                  <td>${val.remote_port}</td>
                  <td>${val.application}</td>
                  <td>${val.pattern_name}</td>
                  <td>${val.usage}</td>

                </tr>`
              })
    var html = htmlToPdfmake(printContents);
    console.log(html)
    const documentDefinition = { content: html, pageSize: "A2",pageOrientation: "portrait",};
    pdfMake.createPdf(documentDefinition).download(ID+".pdf");
  }  else if(ID == "SpeedChart"){
    console.log("true")
    var col = ["Application","OUT Interface","Speed"];
    printContents+=`<table tyle="width:100%">
                  <tr >
                  ${col.map(val=>{
                    return `<th>${val}</th>`
                  })}
                  </tr>
                  `
              this.appTable1.map(val=>{
                printContents+=`<tr>
                  <td>${val.application}</td>
                  <td>${val.out_iface}</td>
                  <td>${val.speed_out}</td>

                </tr>`
              })
    var html = htmlToPdfmake(printContents);
    console.log(html)
    const documentDefinition = { content: html, pageSize: "A2",pageOrientation: "portrait",};
    pdfMake.createPdf(documentDefinition).download(ID+".pdf");
  }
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
     this.selectedItem8 = this.timeIntervals[0].value;
     this.selectedItem9 = this.timeIntervals[0].value;
     this.selectedItem6 = this.timeIntervals[0].value;
    
     }else if(data =='last_3months'){
      this.timeIntervals = timePeriods2;
      this.selectedItem = this.timeIntervals[0].value;
     this.selectedItem2 = this.timeIntervals[0].value;
     this.selectedItem3 = this.timeIntervals[0].value;
     this.selectedItem4 = this.timeIntervals[0].value;
     this.selectedItem5 = this.timeIntervals[0].value;
     this.selectedItem10 = this.timeIntervals[0].value;
     this.selectedItem7 = this.timeIntervals[0].value;
     this.selectedItem8 = this.timeIntervals[0].value;
     this.selectedItem9 = this.timeIntervals[0].value;
     this.selectedItem6 = this.timeIntervals[0].value;
     }else if(data == 'last_6months'){
      this.timeIntervals = timePeriods3;
      this.selectedItem = this.timeIntervals[0].value;
      this.selectedItem2 = this.timeIntervals[0].value;
      this.selectedItem3 = this.timeIntervals[0].value;
      this.selectedItem4 = this.timeIntervals[0].value;
      this.selectedItem5 = this.timeIntervals[0].value;
      this.selectedItem10 = this.timeIntervals[0].value;
      this.selectedItem7 = this.timeIntervals[0].value;
      this.selectedItem8 = this.timeIntervals[0].value;
      this.selectedItem9 = this.timeIntervals[0].value;
      this.selectedItem6 = this.timeIntervals[0].value;
     }else{
      this.timeIntervals = timePeriods;
      this.selectedItem = this.timeIntervals[0].value;
      this.selectedItem2 = this.timeIntervals[0].value;
      this.selectedItem3 = this.timeIntervals[0].value;
      this.selectedItem4 = this.timeIntervals[0].value;
      this.selectedItem5 = this.timeIntervals[0].value;
      this.selectedItem10 = this.timeIntervals[0].value;
      this.selectedItem7 = this.timeIntervals[0].value;
      this.selectedItem8 = this.timeIntervals[0].value;
      this.selectedItem9 = this.timeIntervals[0].value;
      this.selectedItem6 = this.timeIntervals[0].value;
     }
    }
  })
 }


  ngAfterViewInit() {
    //this.getTimePeriod()
    this.timeFormat = LocalS.getCurrentTime();
    this.time = this.analyticsService.currentTime.subscribe((value: string) => {
      if (value != null) {
        this.reloadCurrentPage()
      }
    })
    this.cd.detectChanges();
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
       const AppTime = LocalS.getSelectedTimePeriod();

      const selectedTime = AppTime && AppTime.trim() !== '' ? AppTime : this.timeIntervals[0].value;

      this.selectedItem = selectedTime;
      this.selectedItem2 = selectedTime;
      this.selectedItem3 = selectedTime;
      this.selectedItem4 = selectedTime;
      this.selectedItem5 = selectedTime;
      this.selectedItem6 = selectedTime;
      this.selectedItem7 = selectedTime;
      this.selectedItem8 = selectedTime;
      this.selectedItem9 = selectedTime;
      this.selectedItem10 = selectedTime;
      if (value != null) {
        this.selectedDevice = value;
        if (this.selectedItem == 'custom') {
          this.getData(this.selectedItem, this.start_Time_UTC_Conversion(this.applications_start_time), this.end_Time_UTC_Conversion(this.applications_end_time));
        }
        else {
          this.getData(this.selectedItem, this.applications_start_time, this.applications_end_time);
        }
        //this.getUpload(this.selectedItem7);
        //this.getDownload(this.selectedItem8);        
        this.getHosts(this.selectedItem2);
        this.getConversations(this.selectedItem6);
        this.getPatterns(this.selectedItem3);
        this.getProtocols(this.selectedItem4);
        this.getUserData(this.selectedItem9);
        this.getTable();
        this.getTable1();
        this.getCustomerName()
      }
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

      this.themeOption2 = {
        backgroundColor: echartColors.bg,
        legend: {
          textStyle: {
            color: echartColors.textColor,
          },
          pageTextStyle: {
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

      if (typeof this.appUsageInstance != 'undefined') {
        this.appUsageInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.appUsageInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.hostsInstance != 'undefined') {
        this.hostsInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.hostsInstance.setOption(this.themeOption2); }, 1000);
      }
      if (typeof this.protocolInstance != 'undefined') {
        this.protocolInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.protocolInstance.setOption(this.themeOption2); }, 1000);
      }
      if (typeof this.patternInstance != 'undefined') {
        this.patternInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.patternInstance.setOption(this.themeOption2); }, 1000);
      } if (typeof this.adsUserInstance != 'undefined') {
        this.adsUserInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.adsUserInstance.setOption(this.themeOption2); }, 1000);
      }
      // if (typeof this.uploadsInstance != 'undefined') {
      //   this.uploadsInstance.setOption(this.themeOption2);
      // } else {
      //   setTimeout(() => { this.uploadsInstance.setOption(this.themeOption2); }, 1000);
      // }
      // if (typeof this.downloadsInstance != 'undefined') {
      //   this.downloadsInstance.setOption(this.themeOption2);
      // } else {
      //   setTimeout(() => { this.downloadsInstance.setOption(this.themeOption2); }, 1000);
      // }

    });
  }

  onAppUsageChartInit(e: any) {
    this.appUsageInstance = e;
  }

  // onUploadChartInit(e: any) {
  //   this.uploadsInstance = e;
  // }

  // onDownloadChartInit(e: any) {
  //   this.downloadsInstance = e;
  // }

  onHostsChartInit(e: any) {
    this.hostsInstance = e;
  }

  onPatternChartInit(e: any) {
    this.patternInstance = e;
  }

  onProtocolChartInit(e: any) {
    this.protocolInstance = e;
  }
  onUserChartInit(e: any) {
    this.adsUserInstance = e;
  }

  updateSelectedTime(interval) {
    this.selectedItem = interval;
    if (this.selectedItem != "custom") {
       LocalS.saveSelectedTimePeriod(interval);
      this.getData(this.selectedItem, this.applications_start_time, this.applications_end_time);
    } else {

    }
  }

  getCustomerName() {
    this.analyticsService.getCustomerName().subscribe((data: CustomerName) => {
      if (data) {
        this.customerName = data.name
      } else {
        this.customerName = "No Data";
      }
    });
  }


  customizeApplication() {
    if (this.applications_start_time && this.applications_end_time) {
      this.getData(this.selectedItem, this.start_Time_UTC_Conversion(this.applications_start_time), this.end_Time_UTC_Conversion(this.applications_end_time));
    }
    else {
      this.toastrService.warning("Application Statistics 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }
  customizeHosts() {
    if (this.hosts_start_time && this.hosts_end_time) {
      this.getHosts(this.selectedItem2);
    }
    else {
      this.toastrService.warning("Top Hosts 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }
  customizePatterns() {
    if (this.patterns_start_time && this.patterns_end_time) {
      this.getPatterns(this.selectedItem3);
    }
    else {
      this.toastrService.warning("Top Patterns 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  customizeProtocols() {
    if (this.protocols_start_time && this.protocols_end_time) {
      this.getProtocols(this.selectedItem4);
    }
    else {
      this.toastrService.warning("Top Protocols 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  customizeUsers() {
    if (this.users_start_time && this.users_end_time) {
      this.getUserData(this.selectedItem9);
    }
    else {
      this.toastrService.warning("Top Users 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  customizeConversations() {
    if (this.conversations_start_time && this.conversations_end_time) {
      console.log(this.conversations_start_time,  this.conversations_end_time)
      this.getConversations(this.selectedItem6);
    }
    else {
      this.toastrService.warning("Top Conversations 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  customizeTable() {
    if (this.sessions_start_time && this.sessions_end_time) {
      this.getTable();
    }
    else {
      this.toastrService.warning("Sessions 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  customizeTable1(){
    if(this.speed_start_time && this.speed_end_time){  
      this.getTable1();      
      }
      else {
        this.toastrService.warning("Speed 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
      }
  }

 start_Time_UTC_Conversion(custom_start_date_time){
  var start_date_time=new Date(custom_start_date_time);     
  var start_time_string= start_date_time.getUTCFullYear()+"-"+(start_date_time.getUTCMonth()+1)+"-"+start_date_time.getUTCDate()+" "+start_date_time.getUTCHours()+":"+start_date_time.getUTCMinutes();  
  return start_time_string;
}

  end_Time_UTC_Conversion(custom_end_date_time) {
    var end_date_time = new Date(custom_end_date_time);
    var end_time_string = end_date_time.getUTCFullYear() + "-" + (end_date_time.getUTCMonth() + 1) + "-" + end_date_time.getUTCDate() + " " + end_date_time.getUTCHours() + ":" + end_date_time.getUTCMinutes();
    return end_time_string;
  }

  //onRangeChange(event) {
  //  if (event.start && event.end) {
  //    console.log(event.start);
  //    console.log(event.end);
  //    this.getData(this.selectedIP);
  //  }
  //}

  getData(interval, applications_start_time, applications_end_time) {
    if (this.selectedItem != "custom") {
      LocalS.saveSelectedTimePeriod(interval);
    }
    this.applications = [];
    this.appVisibilityData = [];
    if (this.appUsageInstance) {
      this.appUsageInstance.setOption(this.baseOptions, true);
      this.appUsageInstance.setOption(this.themeOption);
    }

    this.loading = true;
    this.analyticsService.getAppVisibleAllStats(interval, applications_start_time, applications_end_time).subscribe((data: AppVisibilityStats[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          this.applications.push(result.application);
          this.appVisibilityData.push({ value: (parseFloat(result.total_bytes) / 1000000).toFixed(2) });
        });

        this.appUsageOption = { xAxis: { data: this.applications }, series: [{ data: this.appVisibilityData }] };
      } else {
        this.applications.push("No Data");
        this.appVisibilityData.push({ name: "No Data", value: 0 });
        this.appUsageOption = { xAxis: { data: this.applications }, series: [{ data: this.appVisibilityData }] };
      }

      this.loading = false;
    });
  }

  getHosts(interval) {
    this.selectedItem2 = interval;
    if (this.selectedItem2 != "custom") {
      LocalS.saveSelectedTimePeriod(interval);
    }
    if (this.selectedItem2 != "custom" || this.selectedItem2 == "custom" && this.hosts_start_time && this.hosts_end_time) {
      this.hosts = [];
      this.hostsData = [];
      this.highlightedHosts = {};
      if (this.hostsInstance) {
        this.hostsInstance.setOption(this.baseOptions2, true);
        this.hostsInstance.setOption(this.themeOption2);
      }

      let start_time = this.hosts_start_time;
      let end_time = this.hosts_end_time;
      if (this.selectedItem2 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.hosts_start_time);
        end_time = this.end_Time_UTC_Conversion(this.hosts_end_time);
      }

      this.loading2 = true;
      this.analyticsService.getAppHostsStats(interval, start_time, end_time).subscribe((data: AppHostsStats[]) => {
        if (data.length > 0) {
          data.forEach(result => {
            this.hosts.push(result.src_ip);
            this.hostsData.push({ name: result.src_ip, value: (parseFloat(result.total) / 1000000).toFixed(2) });
            this.highlightedHosts[result.src_ip] = true;
          });
          this.hostsOption = { legend: { data: this.hosts, selected: this.highlightedHosts }, series: [{ data: this.hostsData }] };
        } else {
          this.hosts.push("No Data");
          this.hostsData.push({ name: "No Data", value: 0 });
          this.highlightedHosts["No Data"] = true;
          this.hostsOption = { legend: { data: this.hosts, selected: this.highlightedHosts }, series: [{ data: this.hostsData }] };
        }
        this.loading2 = false;
      });
    }
  }

  reloadCurrentPage() {
    window.location.reload()
  }

  getPatterns(interval) {
    this.selectedItem3 = interval;
    if (this.selectedItem3 != "custom") {
      LocalS.saveSelectedTimePeriod(interval);
    }
    if (this.selectedItem3 != "custom" || this.selectedItem3 == "custom" && this.patterns_start_time && this.patterns_end_time) {
      this.patterns = [];
      this.patternData = [];
      this.highlightedPatterns = {};
      if (this.patternInstance) {
        this.patternInstance.setOption(this.baseOptions2, true);
        this.patternInstance.setOption(this.themeOption2);
      }

      let start_time = this.patterns_start_time;
      let end_time = this.patterns_end_time;
      if (this.selectedItem3 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.patterns_start_time);
        end_time = this.end_Time_UTC_Conversion(this.patterns_end_time);
      }


      this.loading3 = true;
      this.analyticsService.getAppPatternStats(interval, start_time, end_time).subscribe((data: AppPatternStats[]) => {
        if (data.length > 0) {
          data.forEach(result => {
            this.patterns.push(result.pattern_name);
            this.patternData.push({ name: result.pattern_name, value: (parseFloat(result.total) / 1000000).toFixed(2) });
            this.highlightedPatterns[result.pattern_name] = true;
          });
          this.patternOption = { color: this.colorPalette2, legend: { data: this.patterns, selected: this.highlightedPatterns }, series: [{ data: this.patternData }] };
        } else {
          this.patterns.push("No Data");
          this.patternData.push({ name: "No Data", value: 0 });
          this.highlightedPatterns["No Data"] = true;
          this.patternOption = { color: this.colorPalette2, legend: { data: this.patterns, selected: this.highlightedPatterns }, series: [{ data: this.patternData }] };
        }
        this.loading3 = false;
      });
    }
  }

  getUpload(interval) {
    this.uploads = [];
    this.uploadData = [];
    this.highlightedUploads = {};
    if (this.uploadsInstance) {
      this.uploadsInstance.setOption(this.baseOptions2, true);
      this.uploadsInstance.setOption(this.themeOption2);
    }
    this.loading7 = true;
    this.analyticsService.getAppVisibleAllStatsUpload(interval).subscribe((data: AppBandWidth[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          this.uploads.push(result.application);
          this.uploadData.push({ name: result.application, value: (parseFloat(result.total) / 1000000).toFixed(2) });
          this.highlightedUploads[result.application] = true;
        });
        this.uploadOption = { color: this.colorPalette4, legend: { data: this.uploads, selected: this.highlightedUploads }, series: [{ data: this.uploadData }] };
      } else {
        this.uploads.push("No Data");
        this.uploadData.push({ name: "No Data", value: 0 });
        this.highlightedUploads["No Data"] = true;
        this.uploadOption = { color: this.colorPalette4, legend: { data: this.uploads, selected: this.highlightedUploads }, series: [{ data: this.uploadData }] };
      }
      this.loading7 = false;
    });
  }

  getDownload(interval) {
    this.downloads = [];
    this.downloadsData = [];
    this.highlightedDownloads = {};
    if (this.downloadsInstance) {
      this.downloadsInstance.setOption(this.baseOptions2, true);
      this.downloadsInstance.setOption(this.themeOption2);
    }
    this.loading8 = true;
    this.analyticsService.getAppVisibleAllStatsDownload(interval).subscribe((data: AppBandWidth[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          this.downloads.push(result.application);
          this.downloadsData.push({ name: result.application, value: (parseFloat(result.total) / 1000000).toFixed(2) });
          this.highlightedDownloads[result.application] = true;
        });
        this.downloadsOption = { color: this.colorPalette5, legend: { data: this.downloads, selected: this.highlightedDownloads }, series: [{ data: this.downloadsData }] };
      } else {
        this.downloads.push("No Data");
        this.downloadsData.push({ name: "No Data", value: 0 });
        this.highlightedDownloads["No Data"] = true;
        this.downloadsOption = { color: this.colorPalette5, legend: { data: this.downloads, selected: this.highlightedDownloads }, series: [{ data: this.downloadsData }] };
      }
      this.loading8 = false;
    });
  }

  getProtocols(interval) {
    this.selectedItem4 = interval;
    if (this.selectedItem4 != "custom") {
      LocalS.saveSelectedTimePeriod(interval);
    }
    if (this.selectedItem4 != "custom" || this.selectedItem4 == "custom" && this.protocols_start_time && this.protocols_end_time) {
      this.protocols = [];
      this.protocolData = [];
      this.highlightedProtocols = {};
      if (this.protocolInstance) {
        this.protocolInstance.setOption(this.baseOptions2, true);
        this.protocolInstance.setOption(this.themeOption2);
      }

      let start_time = this.protocols_start_time;
      let end_time = this.protocols_end_time;
      if (this.selectedItem4 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.protocols_start_time);
        end_time = this.end_Time_UTC_Conversion(this.protocols_end_time);
      }

      this.loading4 = true;
      this.analyticsService.getAppProtocolStats(interval, start_time, end_time).subscribe((data: AppProtocolsStats[]) => {
        if (data.length > 0) {
          data.forEach(result => {
            this.protocols.push(result.protocol);
            this.protocolData.push({ name: result.protocol, value: (parseFloat(result.total) / 1000000).toFixed(2) });
            this.highlightedProtocols[result.protocol] = true;
          });
          this.protocolOption = { color: this.colorPalette3, legend: { data: this.protocols, selected: this.highlightedProtocols }, series: [{ data: this.protocolData }] };
        } else {
          this.protocols.push("No Data");
          this.protocolData.push({ name: "No Data", value: 0 });
          this.highlightedProtocols["No Data"] = true;
          this.protocolOption = { color: this.colorPalette3, legend: { data: this.protocols, selected: this.highlightedProtocols }, series: [{ data: this.protocolData }] };
        }
        this.loading4 = false;
      });
    }
  }


  getUserData(interval) {
    this.selectedItem9 = interval;
    if (this.selectedItem9 != "custom") {
      LocalS.saveSelectedTimePeriod(interval);
    }
    if (this.selectedItem9 != "custom" || this.selectedItem9 == "custom" && this.users_start_time && this.users_end_time) {
      let ads_user;
      this.users = [];
      this.userData = [];
      this.highlightedUsers = {};
      if (this.adsUserInstance) {
        this.adsUserInstance.setOption(this.baseOptions2, true);
        this.adsUserInstance.setOption(this.themeOption2);
      }

      let start_time = this.users_start_time;
      let end_time = this.users_end_time;
      if (this.selectedItem9 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.users_start_time);
        end_time = this.end_Time_UTC_Conversion(this.users_end_time);
      }

      this.loading9 = true;
      this.analyticsService.getTopUserStats(interval, start_time, end_time).subscribe((data: AppUserStats[]) => {
        if (data.length > 0) {
          data.forEach(result => {
            if (result.ads_user == '' || result.ads_user == null) {
              ads_user = 'Unknown'
              this.users.push(ads_user)
            } else {
              ads_user = result.ads_user
              this.users.push(ads_user);
            }

            if (result.ads_user == '' || result.ads_user == null) {
              ads_user = 'Unknown';
              this.userData.push({ name: ads_user, value: (parseFloat(result.total) / 1000000).toFixed(2) });
            } else {
              this.userData.push({ name: ads_user, value: (parseFloat(result.total) / 1000000).toFixed(2) });
            }

            if (result.ads_user == '' || result.ads_user == null) {
              this.highlightedUsers["Unknown"] = true;
            } else {
              this.highlightedUsers[result.ads_user] = true;
            }
          });
          this.userOption = { color: this.colorPalette3, legend: { data: this.users, selected: this.highlightedUsers }, series: [{ data: this.userData }] };
        } else {
          this.users.push("No Data");
          this.userData.push({ name: "No Data", value: 0 });
          this.highlightedUsers["No Data"] = true;
          this.userOption = { color: this.colorPalette3, legend: { data: this.users, selected: this.highlightedUsers }, series: [{ data: this.userData }] };
        }
        this.loading9 = false;
      });
    }
  }

  getConversations(interval) {
    this.selectedItem6 = interval;
    if (this.selectedItem6 != "custom") {
      LocalS.saveSelectedTimePeriod(interval);
    }
    if (this.selectedItem6 != "custom" || this.selectedItem6 == "custom" && this.conversations_start_time && this.conversations_end_time) {
      this.conversations = [];
      let start_time = this.conversations_start_time;
      let end_time = this.conversations_end_time;
      if (this.selectedItem6 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.conversations_start_time);
        end_time = this.end_Time_UTC_Conversion(this.conversations_end_time);
      }
      console.log(start_time, end_time, 'after conversion')
      this.loading6 = true;
      this.analyticsService.getTopConversations(interval, start_time, end_time).subscribe((data: ConversationStats[]) => {
        if (data.length > 0) {
          data.forEach(result => {
            let num = Number(result.total_bytes);
            let usage = "";
            if (num < 1024)
              usage = num + " B";
            else if (num >= 1024 && num < (1024 * 1024))
              usage = (num / 1024).toFixed(2) + " KB";
            else if (num >= (1024 * 1024) && num < (1024 * 1024 * 1024))
              usage = (num / (1024 * 1024)).toFixed(2) + " MB";
            else if (num >= (1024 * 1024 * 1024))
              usage = (num / (1024 * 1024 * 1024)).toFixed(2) + " GB";
            if (result.ads_user == null || result.ads_user == '') {
              result.ads_user = 'Unknown'
            } else {
              result.ads_user = result.ads_user
            }

            this.conversations.push({
              ads_user: result.ads_user, local_ip: result.src_ip, local_port: result.src_port, remote_ip: result.dst_ip, remote_port: result.dst_port, application: result.application, pattern_name: result.pattern_name, usage: usage
            });
            this.source1.load(this.conversations)
          });
        } else {
          this.conversations = [{ local_ip: "No Data", local_port: "-", remote_ip: "-", remote_port: "-", application: "-", usage: "-", ads_user: "-" }];
        }

        this.loading6 = false;
      });
    }
  }

  getTable() {
    if (this.selectedItem5 != "custom") {
      LocalS.saveSelectedTimePeriod(this.selectedItem5);
    }
    if (this.selectedItem5 != "custom" || this.selectedItem5 == "custom" && this.sessions_start_time && this.sessions_end_time) {
      this.appTable = [];
      let start_time = this.sessions_start_time;
      let end_time = this.sessions_end_time;
      if (this.selectedItem5 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.sessions_start_time);
        end_time = this.end_Time_UTC_Conversion(this.sessions_end_time);
      }

      this.loading5 = true;
      this.analyticsService.getAppTable(this.selectedItem5, this.selectedRows, start_time, end_time).subscribe((data: AppTableStats[]) => {
        data.forEach(result => {
          var time_created = this.local.time_format(result.time_created, this.timeFormat);
          var time_expired = this.local.time_format(result.time_expired, this.timeFormat);
          let inFace = "";
          if (Number(result.in_iface) > 20) {
            inFace = "VWAN" + (Number(result.in_iface) - 20);
          }
          else if (Number(result.in_iface) > 0 && Number(result.in_iface) <= 20) {
            inFace = "WAN" + result.in_iface;
          } else {
            inFace = "LAN";
          }

          let outFace = "";
          if (Number(result.out_iface) > 20) {
            outFace = "VWAN" + (Number(result.out_iface) - 20);
          }
          else if (Number(result.out_iface) > 0 && Number(result.out_iface) <= 20) {
            outFace = "WAN" + result.out_iface;
          } else {
            outFace = "LAN";
          }
          if (result.ads_user == null || result.ads_user == '') {
            result.ads_user = 'Unknown'
          } else {
            result.ads_user = result.ads_user
          }

          this.appTable.push({
            "ads_user": result.ads_user,
            "src_ip": result.src_ip,
            "dst_ip": result.dst_ip,
            "src_port": result.src_port,
            "dst_port": result.dst_port,
            "in_iface": inFace,
            "out_iface": outFace,
            "pkts_in": Number(result.pkts_in),
            "pkts_out": Number(result.pkts_out),
            "bytes_in": Number(result.bytes_in),
            "bytes_out": Number(result.bytes_out),
            "time_created": time_created,
            "time_expired": time_expired,
            "protocol": result.protocol,
            "application": result.application,
            "pkt_loss": result.pkt_loss_percen,
            "jitter": result.jitter,
            "latency": (result.latency / 1000).toFixed(0),
            "pattern_name": result.pattern_name,
          });
        });
        this.source.load(this.appTable);
        this.loading5 = false;
      });
    }
  }

  getTable1() {
     if (this.selectedItem10 != "custom") {
      LocalS.saveSelectedTimePeriod(this.selectedItem10);
    }
    if (this.selectedItem10 != "custom" || this.selectedItem10 == "custom" && this.speed_start_time && this.speed_end_time ) {      
    this.appTable1 = [];
    let start_time=this.speed_start_time;
    let end_time=this.speed_end_time;    
    if(this.selectedItem10=='custom'){
       start_time=this.start_Time_UTC_Conversion(this.speed_start_time);
       end_time=this.end_Time_UTC_Conversion(this.speed_end_time);          
     }
    
    this.loading10 = true;
    this.analyticsService.getAppTable1(this.selectedItem10,start_time,end_time).subscribe((data: AppTableStats1[]) => {
      if (data.length > 0) {
      data.forEach(result => {
        let outFace = "";
        if (Number(result.out_iface) > 20) {
          outFace = "VWAN" + (Number(result.out_iface) - 20);
        }
        else if (Number(result.out_iface) > 0 && Number(result.out_iface) <= 20) {
          outFace = "WAN" + result.out_iface;
        } else {
          outFace = "LAN";
        }
        if (result.ads_user == null || result.ads_user == '') {
          result.ads_user = 'Unknown'
        } else {
          result.ads_user = result.ads_user
        }
        this.appTable1.push({name:"SpeedChart",selectedItem:this.selectedItem10,WAN:result.out_iface,
        fromDateTime:this.speed_start_time,toDateTime:this.speed_end_time,
          "out_iface": outFace,
          "application": result.application,
          "speed_out": result.speed_out,
        });
        console.log(this.appTable1)
      });
    } else {
      this.appTable1 = [{ application: "No Data", out_iface: "-", speed_out: "-"}];
    }
      this.source2.load(this.appTable1);
      this.loading10 = false;
    });
    this.appTable1=[]
  }
  }


  detailsPage(selectedItem) {
    if (selectedItem != 'custom') {
      this.router.navigate(['/pages/details-pages/top-host'], { queryParams: { timePeriod: selectedItem, fromDateTime: this.hosts_start_time, toDateTime: this.hosts_end_time } });
    } else {
      if (selectedItem == 'custom' && this.hosts_start_time && this.hosts_end_time) {
        this.router.navigate(['/pages/details-pages/top-host'], { queryParams: { timePeriod: selectedItem, fromDateTime: this.hosts_start_time, toDateTime: this.hosts_end_time } });
      } else {
        this.toastrService.warning("Top Hosts 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
      }
    }
  }

  detailsUserPage(selectedItem) {
    if (selectedItem != 'custom') {
      this.router.navigate(['/pages/details-pages/top-users'], { queryParams: { timePeriod: selectedItem, fromDateTime: this.users_start_time, toDateTime: this.users_end_time } });
    } else {
      if (selectedItem == 'custom' && this.users_start_time && this.users_end_time) {
        this.router.navigate(['/pages/details-pages/top-users'], { queryParams: { timePeriod: selectedItem, fromDateTime: this.users_start_time, toDateTime: this.users_end_time } });
      } else {
        this.toastrService.warning("Top Users 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
      }
    }
  }

  detailsApplicationPage(selectedItem) {
    if (selectedItem != 'custom') {
      this.router.navigate(['/pages/details-pages/top-applications'], { queryParams: { timePeriod: selectedItem, fromDateTime: this.applications_start_time, toDateTime: this.applications_end_time } });
    } else {
      if (this.applications_start_time && this.applications_end_time) {
        this.router.navigate(['/pages/details-pages/top-applications'], { queryParams: { timePeriod: selectedItem, fromDateTime: this.applications_start_time, toDateTime: this.applications_end_time } });
      } else {
        this.toastrService.warning("Application Statistics 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
      }
    }
  }

  detailsPatternsPage(selectedItem) {
    if (selectedItem != 'custom') {
      this.router.navigate(['/pages/details-pages/top-patterns'], { queryParams: { timePeriod: selectedItem, fromDateTime: this.patterns_start_time, toDateTime: this.patterns_end_time } });
    } else {
      if (this.patterns_start_time && this.patterns_end_time) {
        this.router.navigate(['/pages/details-pages/top-patterns'], { queryParams: { timePeriod: selectedItem, fromDateTime: this.patterns_start_time, toDateTime: this.patterns_end_time } });
      } else {
        this.toastrService.warning("Top Patterns 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
      }
    }
  }

  detailsProtocolPage(selectedItem) {
    if (selectedItem != 'custom') {
      this.router.navigate(['/pages/details-pages/top-protocols'], { queryParams: { timePeriod: selectedItem, fromDateTime: this.protocols_start_time, toDateTime: this.protocols_end_time } });
    } else {
      if (this.protocols_start_time && this.protocols_end_time) {
        this.router.navigate(['/pages/details-pages/top-protocols'], { queryParams: { timePeriod: selectedItem, fromDateTime: this.protocols_start_time, toDateTime: this.protocols_end_time } });
      } else {
        this.toastrService.warning("Top Protocols 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
      }
    }
  }

  detailsConversationPage(selectedItem) {
    if (selectedItem != 'custom') {
      this.router.navigate(['/pages/details-pages/top-conversations'], { queryParams: { timePeriod: selectedItem, fromDateTime: this.conversations_start_time, toDateTime: this.conversations_end_time } });
    } else {
      if (this.conversations_start_time && this.conversations_end_time) {
        this.router.navigate(['/pages/details-pages/top-conversations'], { queryParams: { timePeriod: selectedItem, fromDateTime: this.conversations_start_time, toDateTime: this.conversations_end_time } });
      } else {
        this.toastrService.warning("Top Conversations 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
      }
    }
  }

  onPieSliceSelect(event, time) {
    if (time != 'custom') {
      this.router.navigate(['/pages/details-pages/top-patterns-details'], { queryParams: { timePeriod: time, ip: event.data.name, fromDateTime: this.patterns_start_time, toDateTime: this.patterns_end_time } });
    } else {
      if (this.patterns_start_time && this.patterns_end_time) {
        this.router.navigate(['/pages/details-pages/top-patterns-details'], { queryParams: { timePeriod: time, ip: event.data.name, fromDateTime: this.patterns_start_time, toDateTime: this.patterns_end_time } });
      } else {
        this.toastrService.warning("Top Patterns 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
      }
    }
  }

  onPieSliceSelect1(event, time) {
    if (time != 'custom') {
      this.router.navigate(['/pages/details-pages/top-host-details'], { queryParams: { timePeriod: time, ip: event.data.name, fromDateTime: this.hosts_start_time, toDateTime: this.hosts_end_time } });
    } else {
      if (this.hosts_start_time && this.hosts_end_time) {
        this.router.navigate(['/pages/details-pages/top-host-details'], { queryParams: { timePeriod: time, ip: event.data.name, fromDateTime: this.hosts_start_time, toDateTime: this.hosts_end_time } });
      } else {
        this.toastrService.warning("Top Hosts 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
      }
    }
  }

  onPieSliceSelect2(event, time) {
    if (time != 'custom') {
      this.router.navigate(['/pages/details-pages/top-users-details'], { queryParams: { timePeriod: time, ip: event.data.name, fromDateTime: this.users_start_time, toDateTime: this.users_end_time } });
    } else {
      if (this.users_start_time && this.users_end_time) {
        this.router.navigate(['/pages/details-pages/top-users-details'], { queryParams: { timePeriod: time, ip: event.data.name, fromDateTime: this.users_start_time, toDateTime: this.users_end_time } });
      } else {
        this.toastrService.warning("Top Users 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
      }
    }
  }

  onPieSliceSelect3(event, time) {
    if (time != 'custom') {
      this.router.navigate(['/pages/details-pages/top-protocols-details'], { queryParams: { timePeriod: time, protocol: event.data.name, fromDateTime: this.protocols_start_time, toDateTime: this.protocols_end_time } });
    } else {
      if (this.protocols_start_time && this.protocols_end_time) {
        this.router.navigate(['/pages/details-pages/top-protocols-details'], { queryParams: { timePeriod: time, protocol: event.data.name, fromDateTime: this.protocols_start_time, toDateTime: this.protocols_end_time } });
      }
      else {
        this.toastrService.warning("Top Protocols 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
      }
    }
  }

  onPieSliceSelect4(event, time) {
    if (time != 'custom') {
      this.router.navigate(['/pages/details-pages/top-applications-details'], { queryParams: { timePeriod: time, ip: event.name, fromDateTime: this.applications_start_time, toDateTime: this.applications_end_time } });
    } else {
      if (this.applications_start_time && this.applications_end_time) {
        this.router.navigate(['/pages/details-pages/top-applications-details'], { queryParams: { timePeriod: time, ip: event.name, fromDateTime: this.applications_start_time, toDateTime: this.applications_end_time } });
      }
      else {
        this.toastrService.warning("Application Statistics 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
      }
    }
  }




  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }


}

