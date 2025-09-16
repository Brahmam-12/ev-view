import { Component, OnInit, AfterViewInit, OnDestroy, Input } from '@angular/core';
import { timePeriods, timePeriods1, timePeriods2, timePeriods3 } from '../../application/timePeriods';
import { LocalDataSource } from 'ng2-smart-table';
import { NbThemeService } from '@nebular/theme';
import { LocalS } from 'app/auth/utils/Locstorage';
import { ThreatStatsService } from '../threat-stats.service';
import { ThreatStats } from '../threat-statsInfo';
import { AnalyticsService } from 'app/pages/analytics/analytics.service';
import { NbToastrService } from '@nebular/theme';
import { threatsPopupComponent } from '../threats-popup/threats-popup.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
const htmlToPdfmake = require("html-to-pdfmake");
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
import { formatDate } from '@angular/common';
import { CustomerName } from 'app/pages/details-pages/customerData';
import { ThreatDrilldownPopupComponent } from '../drilldown-popup/drilldown-popup.component';


@Component({
  selector: 'app-threat-url-renderer',
  template: `
    <ng-container *ngIf="value.length > 50; else plainText">
      <a href="javascript:void(0)" (click)="openPopup()"
       [ngStyle]="{ color: getTheme() === 'default' ? 'black' : 'white' }">
        {{ value.substring(0, 50) }}...
      </a>
    </ng-container>
    <ng-template #plainText>
      <span>{{ value }}</span>
    </ng-template>
  `,
})
export class ThreatUrlRendererComponent {
  @Input() value!: string;
  @Input() rowData!: any;
  theme: string = '';

  constructor(private modalService: NgbModal) { 

    this.getTheme();
  }

   getTheme() {
    this.theme = LocalS.getCurrentTheme();
    return this.theme;
  }

  openPopup() {
    const modalRef = this.modalService.open(threatsPopupComponent, { size: 'xl' });
    modalRef.componentInstance.url = this.value;
  }
}



@Component({
  selector: 'threat-stats',
  templateUrl: './threat-stats.component.html',
  styleUrls: ['./threat-stats.component.scss'],
  providers: [LocalS]
})
export class ThreatStatsComponent implements OnInit {
  colorPalette = ['#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA'];
  colorPalette2 = ['#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3'];
  colorPalette3 = ['#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f'];
  colorPalette4 = ['#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293'];
  colorPalette5 = ['#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3'];
  timeIntervals = timePeriods3;
  selectedItem = this.timeIntervals[0].value;
  selectedItem6 = this.timeIntervals[0].value;
  selectedItem2 = this.timeIntervals[0].value;
  selectedItem3 = this.timeIntervals[0].value;
  selectedItem4 = this.timeIntervals[0].value;
  selectedItem5 = this.timeIntervals[0].value;
  selectedItem7 = this.timeIntervals[0].value;
  selectedItem8 = this.timeIntervals[0].value;
  selectedItem9 = this.timeIntervals[0].value;
  timeFormat: any
  sub: any;
  themeSub: any;
  time: any;
   customerName = '';
  deviceName = '';
  threat_count = [];
  threat_type = [];
  ThreatStatsDetails = [];
  ThreatStatsDetails1 = [];
  ThreatStatsDetails2 = [];
  ThreatStatsDetails3 = [];
  threat_start_time = '';
  threat_end_time = '';
  ThreatStatsDetails_start_time = '';
  ThreatStatsDetails_end_time = '';
  ThreatStatsDetails_start_time1 = '';
  ThreatStatsDetails_end_time1 = '';
  ThreatStatsDetails_start_time2 = '';
  ThreatStatsDetails_end_time2 = '';
  ThreatStatsDetails_start_time3 = '';
  ThreatStatsDetails_end_time3 = '';
  Threatprotocol_start_time = '';
  Threatprotocol_end_time = '';
  ThreatMalware_start_time = '';
  ThreatMalware_end_time = '';
  sourcePort_start_time;
  sourcePort_end_time;
  destinationsPort_start_time;
  destinationsPort_end_time;
  selectedDevice = "";
  loading = false;
  loading2 = false;
  loading3 = false;
  loading4 = false;
  loading5 = false;
  loading6 = false;
  loading7 = false;
  loading8 = false;
  loading9 = false;
  appUsageOption: any;
  theme = '';
  themeOption: any;
  themeOption2: any;
  isDark = false;
  threatCountInstance: any;
  protocolInstance: any;
  HostslInstance: any;
  Sorc_portInstance: any
  dis_portInstance: any

  Threat_protocol = [];
  Threat_protocolData = [];
  highlightedThreat_protocol = {};
  protocolOption: any;
  ThreatsourcePortOption: any;
  Threat_hosts = [];
  Threat_hostsData = [];
  Threat_highlightedHosts = {};
  Threat_hostsOption = {};

  ThreatsourcePort = [];
  ThreatsourceData = [];
  ThreathighlightedsourcePort = {};
  destinationsOption: any;
  ThreatdestinationsPort = [];
  ThreatdestinationsData = [];
  Threathighlighteddis_Port = {};
  source: LocalDataSource;
  source1: LocalDataSource;
  source2: LocalDataSource;
  source3: LocalDataSource;
  //customerName: any;
  tabledata = [];
  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };



  baseOptions = { //bar chart
    color: this.colorPalette,
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        var result = params[0].axisValueLabel + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value + "</br>";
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
      data: this.threat_type,
    },
    yAxis: {
      type: 'value',
      name: 'No of Hits',
      nameLocation: 'center',
      nameRotate: 90,
      nameGap: 60,
    },
    series: [{
      name: 'No of Hits',
      type: 'bar',
      data: this.threat_count,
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
          result += item.marker + item.seriesName + ": " + item.value + "</br>";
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
      data: this.Threat_protocol,
      selected: this.highlightedThreat_protocol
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
      data: this.Threat_protocolData,
      tooltip: {
        formatter: '{b}: {c} ({d}%)'
      },
      label: {
        formatter: "{b}: {c}",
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

  settings = {
    columns: {
      threat_name: {
        title: 'Name',
        filter: false
      },
      threat_protocol: {
        title: ' Protocol',
      },
      threat_src_ip: {
        title: 'Source IP',
      },
      threat_src_port: {
        title: ' Source Port',
      },
      threat_dest_ip: {
        title: 'Destination IP',
      },
      threat_dest_port: {
        title: 'Destination  Port',
      },
      threat_source_type: {
        title: ' Source Type',
      },
      threat_url: {
        title: 'URL',
        type: 'custom',
        renderComponent: ThreatUrlRendererComponent,
      },
      threat_category: {
        title: ' Category',
      },
      threat_severity: {
        title: ' Severity',
      },
      threat_email_sender: {
        title: ' Email Sender',
        filter: false
      },
      threat_email_receiver: {
        title: ' Email Receiver',
        filter: false
      },
      threat_attachment: {
        title: ' Attachment',
        filter: false
      },
      threat_gentime: {
        title: ' Gentime',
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
      perPage: 10,
    },
    noDataMessage: "No Data Available",
  };


  settings1 = {
    columns: {
      threat_name: {
        title: 'Name',
        filter: false
      },
      threat_protocol: {
        title: ' Protocol',
      },
      threat_src_ip: {
        title: 'Source IP',
      },
      threat_src_port: {
        title: ' Source Port',
      },
      threat_dest_ip: {
        title: 'Destination IP',
      },
      threat_dest_port: {
        title: 'Destination  Port',
      },
      threat_source_type: {
        title: ' Source Type',
      },
      threat_url: {
        title: 'URL',
        type: 'custom',
        renderComponent: ThreatUrlRendererComponent,
      },
      threat_category: {
        title: ' Category',
      },
      threat_severity: {
        title: ' Severity',
      },
      threat_email_sender: {
        title: ' Email Sender',
        filter: false
      },
      threat_email_receiver: {
        title: ' Email Receiver',
        filter: false
      },
      threat_attachment: {
        title: ' Attachment',
        filter: false
      },

      threat_gentime: {
        title: ' Gentime',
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
      perPage: 10,
    },
    noDataMessage: "No Data Available",
  };


  settings2 = {
    columns: {
      threat_name: {
        title: 'Name',
        filter: false
      },
      threat_protocol: {
        title: ' Protocol',
      },
      threat_src_ip: {
        title: 'Source IP',
      },
      threat_src_port: {
        title: ' Source Port',
      },
      threat_dest_ip: {
        title: 'Destination IP',
      },
      threat_dest_port: {
        title: 'Destination  Port',
      },
      threat_source_type: {
        title: ' Source Type',
      },
      threat_url: {
        title: 'URL',
        type: 'custom',
        renderComponent: ThreatUrlRendererComponent,
      },
      threat_category: {
        title: ' Category',
      },
      threat_severity: {
        title: ' Severity',
      },
      threat_email_sender: {
        title: ' Email Sender',
        filter: false
      },
      threat_email_receiver: {
        title: ' Email Receiver',
        filter: false
      },
      threat_attachment: {
        title: ' Attachment',
        filter: false
      },
      threat_gentime: {
        title: ' Gentime',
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
      perPage: 10,
    },
    noDataMessage: "No Data Available",
  };


  settings3 = {
    columns: {
      threat_name: {
        title: 'Name',
        filter: false
      },
      threat_protocol: {
        title: ' Protocol',
      },
      threat_src_ip: {
        title: 'Source IP',
      },
      threat_src_port: {
        title: ' Source Port',
      },
      threat_dest_ip: {
        title: 'Destination IP',
      },
      threat_dest_port: {
        title: 'Destination  Port',
      },
      threat_source_type: {
        title: ' Source Type',
      },
      threat_url: {
        title: 'URL',
        type: 'custom',
        renderComponent: ThreatUrlRendererComponent,
      },
      threat_category: {
        title: ' Category',
      },
      threat_severity: {
        title: ' Severity',
      },
      threat_email_sender: {
        title: ' Email Sender',
        filter: false
      },
      threat_email_receiver: {
        title: ' Email Receiver',
        filter: false
      },
      threat_attachment: {
        title: ' Attachment',
        filter: false
      },
      threat_gentime: {
        title: ' Gentime',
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
      perPage: 10,
    },
    noDataMessage: "No Data Available",
  };

  options = this.baseOptions;
  options2 = this.baseOptions2;

  constructor(private ThreatStatsService: ThreatStatsService, private modalService: NgbModal, private local: LocalS, private themeService: NbThemeService, private analyticsService: AnalyticsService, private toastrService: NbToastrService) {
    this.source = new LocalDataSource();
    this.source1 = new LocalDataSource();
    this.source2 = new LocalDataSource();
    this.source3 = new LocalDataSource();
    this.getTheme();
  }
  getTheme() {
    this.theme = LocalS.getCurrentTheme();
    return this.theme;
  }

  ngOnInit(): void {
  }

  openPopup(url: string) {
    const modalRef = this.modalService.open(threatsPopupComponent, { size: 'lg' });
    modalRef.componentInstance.url = url;
  }

  ngAfterViewInit() {
    this.timeFormat = LocalS.getCurrentTime();
    this.time = this.analyticsService.currentTime.subscribe((value: string) => {
      if (value != null) {
        this.reloadCurrentPage()
      }
    })

    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.selectedDevice = value;
        if (this.selectedItem == 'custom') {
          this.getData(this.selectedItem, this.start_Time_UTC_Conversion(this.threat_start_time), this.end_Time_UTC_Conversion(this.threat_end_time), this.selectedDevice);
        }
        else {
          this.getData(this.selectedItem, this.threat_start_time, this.threat_end_time, this.selectedDevice);
        }
        this.getCustomerName()
        this.getThreatStatsDetails(this.selectedItem6);
        this.getProtocol(this.selectedItem2);
        this.getThreatMalware(this.selectedItem3);
        this.getThreatSrcport(this.selectedItem4);
        this.getThreatdestinationsport(this.selectedItem5);
        this.getThreatStatsDetails1(this.selectedItem7);
        this.getThreatStatsDetails2(this.selectedItem8);
        this.getThreatStatsDetails3(this.selectedItem9)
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


      if (typeof this.threatCountInstance != 'undefined') {
        this.threatCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.threatCountInstance.setOption(this.themeOption); }, 1000);
      }

      if (typeof this.protocolInstance != 'undefined') {
        this.protocolInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.protocolInstance.setOption(this.themeOption2); }, 1000);
      }

      if (typeof this.HostslInstance != 'undefined') {
        this.HostslInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.HostslInstance.setOption(this.themeOption2); }, 1000);
      }
      if (typeof this.Sorc_portInstance != 'undefined') {
        this.Sorc_portInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.Sorc_portInstance.setOption(this.themeOption2); }, 1000);
      }
      if (typeof this.dis_portInstance != 'undefined') {
        this.dis_portInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.dis_portInstance.setOption(this.themeOption2); }, 1000);
      }
    });

  }

  reloadCurrentPage() {
    window.location.reload()
  }
  onAppUsageChartInit(e: any) {
    this.threatCountInstance = e;
  }

  onProtocolChartInit(e: any) {
    this.protocolInstance = e;
  }

  onHostsChartInit(e: any) {
    this.HostslInstance = e;
  }
  onSrcportChartInit(e: any) {
    this.Sorc_portInstance = e;
  }

  ondestinationsChartInit(e: any) {
    this.dis_portInstance = e;
  }

  updateSelectedTime(interval) {
    this.selectedItem = interval;
    if (this.selectedItem != "custom") {
      this.getData(this.selectedItem, this.threat_start_time, this.threat_end_time, this.selectedDevice);
    } else {

    }
  }


  start_Time_UTC_Conversion(custom_start_date_time) {
    var start_date_time = new Date(custom_start_date_time);
    var start_time_string = start_date_time.getUTCFullYear() + "-" + (start_date_time.getUTCMonth() + 1) + "-" + start_date_time.getUTCDate() + " " + start_date_time.getUTCHours() + ":" + start_date_time.getUTCMinutes();
    return start_time_string;
  }

  end_Time_UTC_Conversion(custom_end_date_time) {
    var end_date_time = new Date(custom_end_date_time);
    var end_time_string = end_date_time.getUTCFullYear() + "-" + (end_date_time.getUTCMonth() + 1) + "-" + end_date_time.getUTCDate() + " " + end_date_time.getUTCHours() + ":" + end_date_time.getUTCMinutes();
    return end_time_string;
  }


  customizeThreat() {
    if (this.threat_start_time && this.threat_end_time) {
      this.getData(this.selectedItem, this.start_Time_UTC_Conversion(this.threat_start_time), this.end_Time_UTC_Conversion(this.threat_end_time), this.selectedDevice);
    }
    else {
      this.toastrService.warning("Threat Stats 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  customizeProtocol() {
    if (this.Threatprotocol_start_time && this.Threatprotocol_end_time) {
      this.getProtocol(this.selectedItem2);
    }
    else {
      this.toastrService.warning("Threat Stats  'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  customizeMalware() {
    if (this.ThreatMalware_start_time && this.ThreatMalware_end_time) {
      this.getThreatMalware(this.selectedItem3);
    }
    else {
      this.toastrService.warning("Threat Stats  'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  customizeThreatSrcport() {
    if (this.sourcePort_start_time && this.sourcePort_end_time) {
      this.getThreatSrcport(this.selectedItem4);
    }
    else {
      this.toastrService.warning("Threat Stats  'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }


  customizeDestinationsPort() {
    if (this.destinationsPort_start_time && this.destinationsPort_end_time) {
      this.getThreatdestinationsport(this.selectedItem5);
    }
    else {
      this.toastrService.warning("Threat Stats  'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }
  customizeThreatStatsDetails() {
    if (this.ThreatStatsDetails_start_time && this.ThreatStatsDetails_end_time) {
      this.getThreatStatsDetails(this.selectedItem6);
    }
    else {
      this.toastrService.warning("Threat Stats  'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }
  


  customizeThreatStatsDetails1() {
    if (this.ThreatStatsDetails_start_time1 && this.ThreatStatsDetails_end_time1) {
      this.getThreatStatsDetails1(this.selectedItem7)
    }
    else {
      this.toastrService.warning("Threat Stats  'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }


  customizeThreatStatsDetails2() {
    if (this.ThreatStatsDetails_start_time2 && this.ThreatStatsDetails_end_time2) {
      this.getThreatStatsDetails2(this.selectedItem8)
    }
    else {
      this.toastrService.warning("Threat Stats  'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }


  customizeThreatStatsDetails3() {
    if (this.ThreatStatsDetails_start_time3 && this.ThreatStatsDetails_end_time3) {
      this.getThreatStatsDetails3(this.selectedItem9)
    }
    else {
      this.toastrService.warning("Threat Stats  'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }


  getData(interval, threat_start_time, threat_end_time, selectedDevice) {
    this.threat_count = [];
    this.threat_type = [];
    if (this.threatCountInstance) {
      this.threatCountInstance.setOption(this.baseOptions, true);
      this.threatCountInstance.setOption(this.themeOption);
    }
    let start_time = this.threat_start_time;
    let end_time = this.threat_end_time;
    if (this.selectedItem == 'custom') {
      start_time = this.start_Time_UTC_Conversion(this.threat_start_time);
      end_time = this.end_Time_UTC_Conversion(this.threat_end_time);
    }

    this.loading = true;
    this.ThreatStatsService.getThreatStatsCount(interval, start_time, end_time, this.selectedDevice).subscribe((data: ThreatStats[]) => {
      if (data.length > 0) {
        const threatCountMap = {};
        data.forEach(item => {
          const threatType = item.threat_type;
          if (threatCountMap[threatType]) {
            threatCountMap[threatType]++;
          } else {
            threatCountMap[threatType] = 1;
          }
        });
        this.threat_type = Object.keys(threatCountMap);
        this.threat_count = Object.values(threatCountMap);

         this.appUsageOption = {
          xAxis: { data: this.threat_type },
          series: [{ data: this.threat_count }]
        };
      } else {
        // Update the data and options for "No data"
        this.threat_count = [0];
        this.threat_type = ['No data'];  // Make sure this is an array of strings
        this.appUsageOption = {
          xAxis: { data: this.threat_type },
          series: [{ data: this.threat_count }]
        };
      }
      this.loading = false;
    });
  }


  getThreatStatsDetails(interval) {
    this.selectedItem6 = interval;
    if (this.selectedItem6 != "custom" || this.selectedItem6 == "custom" && this.ThreatStatsDetails_start_time && this.ThreatStatsDetails_end_time) {
      this.ThreatStatsDetails = [];
      let start_time = this.ThreatStatsDetails_start_time;
      let end_time = this.ThreatStatsDetails_end_time;
      if (this.selectedItem6 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.ThreatStatsDetails_start_time);
        end_time = this.end_Time_UTC_Conversion(this.ThreatStatsDetails_end_time);
      }
      this.loading6 = true;
      this.ThreatStatsService.getThreatStats(interval, start_time, end_time, this.selectedDevice).subscribe((data: ThreatStats[]) => {
        if (data.length > 0) {
          data.forEach(result => {
            var time = this.local.time_format(result.threat_time, this.timeFormat);
            var time2 = this.local.time_format(result.threat_gentime, this.timeFormat);
            this.ThreatStatsDetails.push({
              "threat_type": result.threat_type,
              "threat_protocol": result.threat_protocol,
              "threat_src_ip": result.threat_src_ip,
              "threat_src_port": result.threat_src_port,
              "threat_dest_ip": result.threat_dest_ip,
              "threat_dest_port": result.threat_dest_port,
              "threat_source_type": result.threat_source_type,
              "threat_name": result.threat_name,
              "threat_url": result.threat_url,
              "threat_email_sender": result.threat_email_sender,
              "threat_email_receiver": result.threat_email_receiver,
              "threat_attachment": result.threat_attachment,
              "threat_category": result.threat_category,
              "threat_severity": result.threat_severity,
              "threat_gentime": time2         
            });
          })
          this.source.load(this.ThreatStatsDetails);
        } else {
          this.ThreatStatsDetails = [];
          this.source.load(this.ThreatStatsDetails);
        }
        this.loading6 = false;
      }
      );
    }
  }

  getProtocol(interval) {
    this.selectedItem2 = interval;
    if (this.selectedItem2 != "custom" || this.selectedItem2 == "custom" && this.Threatprotocol_start_time && this.Threatprotocol_end_time) {
      this.Threat_protocol = [];
      this.Threat_protocolData = [];
      this.highlightedThreat_protocol = {};
      if (this.protocolInstance) {
        this.protocolInstance.setOption(this.baseOptions2, true);
        this.protocolInstance.setOption(this.themeOption2);
      }

      let start_time = this.Threatprotocol_start_time;
      let end_time = this.Threatprotocol_end_time;
      if (this.selectedItem2 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.Threatprotocol_start_time);
        end_time = this.end_Time_UTC_Conversion(this.Threatprotocol_end_time);
      }
      this.loading2 = true;
      this.ThreatStatsService.getThreatProtocol(interval, start_time, end_time, this.selectedDevice).subscribe((data: ThreatStats[]) => {
        if (data.length > 0) {
          const threatProtocolCountMap = {};
          data.forEach(result => {
            if (threatProtocolCountMap[result.threat_protocol]) {
              threatProtocolCountMap[result.threat_protocol]++;
            } else {
              threatProtocolCountMap[result.threat_protocol] = 1;
            }
          });
          Object.keys(threatProtocolCountMap).forEach(threat_protocol => {
            this.Threat_protocol.push(threat_protocol);
            this.Threat_protocolData.push({
              value: threatProtocolCountMap[threat_protocol],
              name: threat_protocol
            });
            this.highlightedThreat_protocol[threat_protocol] = true;
          });
          this.protocolOption = { legend: { data: this.Threat_protocol, selected: this.highlightedThreat_protocol }, series: [{ data: this.Threat_protocolData }] };

        }

        else {
          this.Threat_protocol.push('No data');
          this.Threat_protocolData.push({ value: 0, name: 'No data' });
          this.highlightedThreat_protocol['No data'] = true;
          this.protocolOption = { legend: { data: this.Threat_protocol }, series: [{ data: this.Threat_protocolData }] };
        }
        this.loading2 = false;
      });
    }
  }
  getThreatMalware(interval) {
    this.selectedItem3 = interval;
    if (this.selectedItem3 != "custom" || this.selectedItem3 == "custom" && this.ThreatMalware_start_time && this.ThreatMalware_end_time) {
      this.Threat_hosts = [];
      this.Threat_hostsData = [];
      this.Threat_highlightedHosts = {};
      if (this.HostslInstance) {
        this.HostslInstance.setOption(this.baseOptions2, true);
        this.HostslInstance.setOption(this.themeOption2);
      }

      let start_time = this.ThreatMalware_start_time;
      let end_time = this.ThreatMalware_end_time;
      if (this.selectedItem3 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.ThreatMalware_start_time);
        end_time = this.end_Time_UTC_Conversion(this.ThreatMalware_end_time);
      }

      this.loading3 = true;
      this.ThreatStatsService.getThreatalwareStats(interval, start_time, end_time, this.selectedDevice).subscribe((data: ThreatStats[]) => {
        if (data.length > 0) {
          const threatMalwareCountMap = {};
          data.forEach(result => {
            if (threatMalwareCountMap[result.threat_name]) {
              threatMalwareCountMap[result.threat_name]++;
            } else {
              threatMalwareCountMap[result.threat_name] = 1;
            }
          });
          Object.keys(threatMalwareCountMap).forEach(threat_name => {
            this.Threat_hosts.push(threat_name);
            this.Threat_hostsData.push({
              value: threatMalwareCountMap[threat_name],
              name: threat_name
            });
            this.Threat_highlightedHosts[threat_name] = true;
          });
          this.Threat_hostsOption = { legend: { data: this.Threat_hosts, selected: this.Threat_highlightedHosts }, series: [{ data: this.Threat_hostsData }] };
        }
        else {
          this.Threat_hosts.push("No Data");
          this.Threat_hostsData.push({ name: "No Data", value: 0 });
          this.Threat_highlightedHosts["No Data"] = true;
          this.Threat_hostsOption = { legend: { data: this.Threat_hosts, selected: this.Threat_highlightedHosts }, series: [{ data: this.Threat_hostsData }] };
        }
        this.loading3 = false;
      });
    }
  }



  getThreatSrcport(interval) {
    this.selectedItem4 = interval;
    if (this.selectedItem4 != "custom" || this.selectedItem4 == "custom" && this.sourcePort_start_time && this.sourcePort_end_time) {
      this.ThreatsourcePort = [];
      this.ThreatsourceData = [];
      this.ThreathighlightedsourcePort = {};

      if (this.Sorc_portInstance) {
        this.Sorc_portInstance.setOption(this.baseOptions2, true);
        this.Sorc_portInstance.setOption(this.themeOption2);
      }

      let start_time = this.sourcePort_start_time;
      let end_time = this.sourcePort_end_time;
      if (this.selectedItem4 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.sourcePort_start_time);
        end_time = this.end_Time_UTC_Conversion(this.sourcePort_end_time);
      }
      this.loading4 = true;
      this.ThreatStatsService.getThreatSrcport(interval, start_time, end_time, this.selectedDevice).subscribe((data: ThreatStats[]) => {

        if (data.length > 0) {
          const threatSrcIpCountMap = {};
          data.forEach(result => {
            if (threatSrcIpCountMap[result.threat_src_ip]) {
              threatSrcIpCountMap[result.threat_src_ip]++;
            } else {
              threatSrcIpCountMap[result.threat_src_ip] = 1;
            }
          });
          Object.keys(threatSrcIpCountMap).forEach(threat_src_ip => {
            this.ThreatsourcePort.push(threat_src_ip);
            this.ThreatsourceData.push({
              value: threatSrcIpCountMap[threat_src_ip],
              name: threat_src_ip
            });
            this.ThreathighlightedsourcePort[threat_src_ip] = true;
          });

          this.ThreatsourcePortOption = { color: this.colorPalette2, legend: { data: this.ThreatsourcePort, selected: this.ThreathighlightedsourcePort }, series: [{ data: this.ThreatsourceData }] };
        }
        else {
          this.ThreatsourcePort.push("No Data");
          this.ThreatsourceData.push({ name: "No Data", value: 0 });
          this.ThreathighlightedsourcePort["No Data"] = true;
          this.ThreatsourcePortOption = { color: this.colorPalette2, legend: { data: this.ThreatsourcePort, selected: this.ThreathighlightedsourcePort }, series: [{ data: this.ThreatsourceData }] };
        }
        this.loading4 = false;
      });
    }
  }

  getThreatdestinationsport(interval) {
    this.selectedItem5 = interval;
    if (this.selectedItem5 != "custom" || this.selectedItem5 == "custom" && this.destinationsPort_start_time && this.destinationsPort_end_time) {
      this.ThreatdestinationsPort = [];
      this.ThreatdestinationsData = [];
      this.Threathighlighteddis_Port = {};

      if (this.dis_portInstance) {
        this.dis_portInstance.setOption(this.baseOptions2, true);
        this.dis_portInstance.setOption(this.themeOption2);
      }

      let start_time = this.sourcePort_start_time;
      let end_time = this.sourcePort_end_time;
      if (this.selectedItem5 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.destinationsPort_start_time);
        end_time = this.end_Time_UTC_Conversion(this.destinationsPort_end_time);
      }


      this.loading5 = true;
      this.ThreatStatsService.getThreatdestinationsport(interval, start_time, end_time, this.selectedDevice).subscribe((data: ThreatStats[]) => {
        if (data.length > 0) {
          const threatdestinationCountMap = {};
          data.forEach(result => {
            if (threatdestinationCountMap[result.threat_dest_ip]) {
              threatdestinationCountMap[result.threat_dest_ip]++;
            } else {
              threatdestinationCountMap[result.threat_dest_ip] = 1;
            }
          });
          Object.keys(threatdestinationCountMap).forEach(threat_dest_ip => {
            this.ThreatdestinationsPort.push(threat_dest_ip);
            this.ThreatdestinationsData.push({
              value: threatdestinationCountMap[threat_dest_ip],
              name: threat_dest_ip
            });
            this.Threathighlighteddis_Port[threat_dest_ip] = true;
          });
          this.destinationsOption = { color: this.colorPalette2, legend: { data: this.ThreatdestinationsPort, selected: this.Threathighlighteddis_Port }, series: [{ data: this.ThreatdestinationsData }] };
        } else {
          this.ThreatdestinationsPort.push("No Data");
          this.ThreatdestinationsData.push({ name: "No Data", value: 0 });
          this.Threathighlighteddis_Port["No Data"] = true;
          this.destinationsOption = { color: this.colorPalette2, legend: { data: this.ThreatdestinationsPort, selected: this.Threathighlighteddis_Port }, series: [{ data: this.ThreatdestinationsData }] };
        }
        this.loading5 = false;
      });
    }
  }

  getThreatStatsDetails1(interval) {
    this.selectedItem7 = interval;
    if (this.selectedItem7 != "custom" || this.selectedItem7 == "custom" && this.ThreatStatsDetails_start_time1 && this.ThreatStatsDetails_end_time1) {
      this.ThreatStatsDetails1 = [];
      let start_time = this.ThreatStatsDetails_start_time1;
      let end_time = this.ThreatStatsDetails_end_time1;
      if (this.selectedItem7 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.ThreatStatsDetails_start_time1);
        end_time = this.end_Time_UTC_Conversion(this.ThreatStatsDetails_end_time1);
      }
      this.loading7 = true;
      this.ThreatStatsService.getThreatStats1(interval, start_time, end_time, this.selectedDevice).subscribe((data: ThreatStats[]) => {
        if (data.length > 0) {
          data.forEach(result => {
            var time = this.local.time_format(result.threat_time, this.timeFormat);
            var time2 = this.local.time_format(result.threat_gentime, this.timeFormat);
            this.ThreatStatsDetails1.push({
              "threat_type": result.threat_type,
              "threat_protocol": result.threat_protocol,
              "threat_src_ip": result.threat_src_ip,
              "threat_src_port": result.threat_src_port,
              "threat_dest_ip": result.threat_dest_ip,
              "threat_dest_port": result.threat_dest_port,
              "threat_source_type": result.threat_source_type,
              "threat_name": result.threat_name,
              "threat_url": result.threat_url,
              "threat_email_sender": result.threat_email_sender,
              "threat_email_receiver": result.threat_email_receiver,
              "threat_attachment": result.threat_attachment,
              "threat_category": result.threat_category,
              "threat_severity": result.threat_severity,
              "threat_gentime": time2
            });
          })
          this.source1.load(this.ThreatStatsDetails1);
        } else {
          this.ThreatStatsDetails1 = [];
          this.source1.load(this.ThreatStatsDetails1);
        }
        this.loading7 = false;
      }
      );
    }
  }

  getThreatStatsDetails2(interval) {
    this.selectedItem8 = interval;
    if (this.selectedItem8 != "custom" || this.selectedItem8 == "custom" && this.ThreatStatsDetails_start_time2 && this.ThreatStatsDetails_end_time2) {
      this.ThreatStatsDetails2 = [];
      let start_time = this.ThreatStatsDetails_start_time2;
      let end_time = this.ThreatStatsDetails_end_time2;
      if (this.selectedItem8 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.ThreatStatsDetails_start_time2);
        end_time = this.end_Time_UTC_Conversion(this.ThreatStatsDetails_end_time2);
      }
      this.loading8 = true;
      this.ThreatStatsService.getThreatStats2(interval, start_time, end_time, this.selectedDevice).subscribe((data: ThreatStats[]) => {
        if (data.length > 0) {
          data.forEach(result => {
            var time = this.local.time_format(result.threat_time, this.timeFormat);
            var time2 = this.local.time_format(result.threat_gentime, this.timeFormat);
            this.ThreatStatsDetails2.push({
              "threat_type": result.threat_type,
              "threat_protocol": result.threat_protocol,
              "threat_src_ip": result.threat_src_ip,
              "threat_src_port": result.threat_src_port,
              "threat_dest_ip": result.threat_dest_ip,
              "threat_dest_port": result.threat_dest_port,
              "threat_source_type": result.threat_source_type,
              "threat_name": result.threat_name,
              "threat_url": result.threat_url,
              "threat_email_sender": result.threat_email_sender,
              "threat_email_receiver": result.threat_email_receiver,
              "threat_attachment": result.threat_attachment,
              "threat_category": result.threat_category,
              "threat_severity": result.threat_severity,
              "threat_gentime": time2
            });
          })
          this.source2.load(this.ThreatStatsDetails2);
        } else {
          this.ThreatStatsDetails2 = [];
          this.source2.load(this.ThreatStatsDetails2);
        }
        this.loading8 = false;
      }
      );
    }
  }

  getThreatStatsDetails3(interval) {
    this.selectedItem9 = interval;
    if (this.selectedItem9 != "custom" || this.selectedItem9 == "custom" && this.ThreatStatsDetails_start_time3 && this.ThreatStatsDetails_end_time3) {
      this.ThreatStatsDetails3 = [];
      let start_time = this.ThreatStatsDetails_start_time3;
      let end_time = this.ThreatStatsDetails_end_time3;
      if (this.selectedItem9 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.ThreatStatsDetails_start_time3);
        end_time = this.end_Time_UTC_Conversion(this.ThreatStatsDetails_end_time3);
      }
      this.loading9 = true;
      this.ThreatStatsService.getThreatStats3(interval, start_time, end_time, this.selectedDevice).subscribe((data: ThreatStats[]) => {
        if (data.length > 0) {
          data.forEach(result => {
            var time = this.local.time_format(result.threat_time, this.timeFormat);
            var time2 = this.local.time_format(result.threat_gentime, this.timeFormat);
            this.ThreatStatsDetails3.push({
              "threat_type": result.threat_type,
              "threat_protocol": result.threat_protocol,
              "threat_src_ip": result.threat_src_ip,
              "threat_src_port": result.threat_src_port,
              "threat_dest_ip": result.threat_dest_ip,
              "threat_dest_port": result.threat_dest_port,
              "threat_source_type": result.threat_source_type,
              "threat_name": result.threat_name,
              "threat_url": result.threat_url,
              "threat_email_sender": result.threat_email_sender,
              "threat_email_receiver": result.threat_email_receiver,
              "threat_attachment": result.threat_attachment,
              "threat_category": result.threat_category,
              "threat_severity": result.threat_severity,
              "threat_gentime": time2
            });
          })
          this.source3.load(this.ThreatStatsDetails3);
        } else {
          this.ThreatStatsDetails3 = [];
          this.source3.load(this.ThreatStatsDetails3);
        }
        this.loading9 = false;
      }
      );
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


  async printChart(ID, interval, report, start_time, end_time) {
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
      } else {
        let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
        let endTime = formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
        popupWin.document.write(`
         <html>
           <head>
             <h1><title>${name + "__" + ID + "__" + today}</title></h1>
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

  async pdfChart(ID, interval, report, start_time, end_time) {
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
      } else {
        let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
        let endTime = formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
        var period = ("Period: " + startTime + "-" + endTime)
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

  printTable(ID, interval, report, start_time, end_time): void {
    let name = LocalS.getInstanceName()
    let customer = this.customerName
    var today = new Date();
    let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
    // let customerName=LocalS.getCustomerName()
    let printContents, popupWin;
    popupWin = window.open('', 'PrintWindow', 'width=750,height=650,top=50,left=50,toolbars=no,scrollbars=yes,status=no,resizable=yes');
    printContents = '';
    if (ID == "RansomwareTable" || ID == "Virus" || ID == 'DLP' || ID == "Malware") {
      var col = ["Name,", "Protocol,", "Source IP,", "Source Port,", "Destination IP,", "Destination Port,", "Source Type,", "URL,", "Email Sender,", "Email Receiver,", "Attachment,", "Category,", "Severity,", "Gentime,"];
      printContents += `<table>
    <tr >
    ${col.map(val => {
        return `<th>${val}</th>`
      })}
    </tr>`
      this.ThreatStatsDetails.map(val => {
        printContents += `<tr>
      <td>${val.threat_name}</td>
      <td>${val.threat_protocol}</td>
      <td>${val.threat_src_ip}</td>
      <td>${val.threat_src_port}</td>
      <td>${val.threat_dest_ip}</td>
      <td>${val.threat_dest_port}</td>
      <td>${val.threat_source_type}</td>
      <td>${val.threat_url}</td>
      <td>${val.threat_email_sender}</td>
      <td>${val.threat_email_receiver}</td>
      <td>${val.threat_attachment}</td>
      <td>${val.threat_category}</td>
      <td>${val.threat_severity}</td>
      <td>${val.threat_gentime}</td>
    </tr>`
      })
    }
    popupWin.document.open();
    if (interval != 'custom') {
      popupWin.document.write(
        `<html>
        <head>
             <h1><title>${name + "__" + report + "__" + today}</title></h1>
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
    } else {
      let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
      let endTime = formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
      popupWin.document.write(
        `<html>
              <head>
                   <h1><title>${name + "__" + report + "__" + today}</title></h1>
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

  pdfTable(ID, interval, report, start_time, end_time): void {
    let name = LocalS.getInstanceName()
    let customer = this.customerName
    var today = new Date();
    let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
    // let customerName=LocalS.getCustomerName()
    let printContents
    if (interval != 'custom') {
      printContents = `
            <img src=data:image/png;base64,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>
             <p>Report Name: ${report}</p>
             <p> Customer Name: ${customer}</p>
             <p> Site Name: ${name}</p>
             <p>Period: ${interval}</p>
             <p>Report Generated Date: ${date}</p>`;
    } else {
      let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
      let endTime = formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
      printContents = `
            <img src=data:image/png;base64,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>
             <p>Report Name: ${report}</p>
             <p> Customer Name: ${customer}</p>
             <p> Site Name: ${name}</p>
             <p>Period: ${startTime} - ${endTime}</p>
             <p>Report Generated Date: ${date}</p>`;

    }
    if (ID == "RansomwareTable" || ID == "Virus" || ID == "DLP" || ID == "Malware") {
      this.tabledata = [];
      if (ID == "RansomwareTable") {
        this.tabledata = this.ThreatStatsDetails;
      } else if (ID == "Virus") {
        this.tabledata = this.ThreatStatsDetails1;

      } else if (ID == "DLP") {
        this.tabledata = this.ThreatStatsDetails2;
      } else {
        this.tabledata = this.ThreatStatsDetails3;
      }
      var col = [
        "Threat Name", "Protocol", "Source IP", "Source Port", "Destination IP", "Destination Port",
        "Source Type", "URL", "Email Sender", "Email Receiver", "Attachment",
        "Category", "Severity", "Gentime"
      ];


      printContents += `<table>
          <tr>
            ${col.map(val => `<th>${val}</th>`).join('')}
          </tr>`;

      this.tabledata.forEach(val => {
        printContents += `<tr>
                <td>${val.threat_name || 'N/A'}</td>
                <td>${val.threat_protocol || 'N/A'}</td>
                <td>${val.threat_src_ip || 'N/A'}</td>
                <td>${val.threat_src_port || 'N/A'}</td>
                <td>${val.threat_dest_ip || 'N/A'}</td>
                <td>${val.threat_dest_port || 'N/A'}</td>
                <td>${val.threat_source_type || 'N/A'}</td>
              <td style="word-break: break-word; white-space: normal; max-width: 150px;" title="${val.threat_url || 'N/A'}">
  ${val.threat_url ?
            `${val.threat_url.substring(0, 45)}<br>${val.threat_url.substring(45)}` :
            'N/A'}
</td>

                <td>${val.threat_email_sender || 'N/A'}</td>
                <td>${val.threat_email_receiver || 'N/A'}</td>
                <td>${val.threat_attachment || 'N/A'}</td>
                <td>${val.threat_category || 'N/A'}</td>
                <td>${val.threat_severity || 'N/A'}</td>
                <td>${val.threat_gentime || 'N/A'}</td>
            </tr>`;
      });



      printContents += `</table>`;

      var html = htmlToPdfmake(printContents);
      const colWidths = [
        'auto', 'auto', 'auto', 'auto', 'auto', 'auto',
        'auto', '150px', 'auto', 'auto', 'auto',
        'auto', 'auto', 'auto'
      ]; // Limit URL column to 150px

      const documentDefinition = {
        content: htmlToPdfmake(printContents),
        pageSize: "A2",
        pageOrientation: "landscape",
        styles: {
          table: {
            fontSize: 10,
            tableLayout: 'auto',
          },
          urlColumn: {
            fontSize: 9,
            alignment: 'left',
            margin: [0, 0, 0, 0], // Optional padding
            lineHeight: 1.2 // Adjust line spacing for better readability
          }
        },
        table: {
          headerRows: 1,
          widths: colWidths,
          body: [
            [col.map(val => val)], // Add headers
            ...this.ThreatStatsDetails.map(val => [
              val.threat_name || 'N/A',
              val.threat_protocol || 'N/A',
              val.threat_src_ip || 'N/A',
              val.threat_src_port || 'N/A',
              val.threat_dest_ip || 'N/A',
              val.threat_dest_port || 'N/A',
              val.threat_source_type || 'N/A',
              {
                text: val.threat_url || 'N/A',
                style: 'urlColumn' // Ensure you have defined the style for URL
              },
              val.threat_email_sender || 'N/A',
              val.threat_email_receiver || 'N/A',
              val.threat_attachment || 'N/A',
              val.threat_category || 'N/A',
              val.threat_severity || 'N/A',
              val.threat_gentime || 'N/A'
            ])
          ]
        }
      };

      pdfMake.createPdf(documentDefinition).download(ID + ".pdf");
    }




  }

  cvsDownload(ID) {
    if (ID == "RansomwareTable") {
      this.downloadFile(this.ThreatStatsDetails, 'RansomwareTable');
    } else if (ID == "Virus") {
      this.downloadFile(this.ThreatStatsDetails1, 'Virus');
    } else if (ID == "DLP") {
      this.downloadFile(this.ThreatStatsDetails2, 'DLP');
    } else if (ID == "Malware") {
      this.downloadFile(this.ThreatStatsDetails3, 'Malware');
    }



  }

  ThreatStaticsHeader = [
    "Threat Name", "Protocol", "Source IP", "Source Port", "Destination IP", "Destination Port",
    "Source Type", "URL", "Email Sender", "Email Receiver", "Attachment",
    "Category", "Severity", "Gentime"];


  downloadFile(data, filename) {
    let csvData
    if (filename == 'RansomwareTable' || filename == 'Virus' || filename == 'DLP' || filename == 'Malware') {
      csvData = this.ConvertToCSV(data, this.ThreatStaticsHeader);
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
    let array = Array.isArray(objArray) ? objArray : JSON.parse(objArray);
    let str = '';

    // Add header row to the CSV
    let row = 'S.No,';
    for (let i = 0; i < headerList.length; i++) {
      row += headerList[i] + ',';
    }
    row = row.slice(0, -1); // Remove the last comma
    str += row + '\r\n';

    // Add data rows to the CSV
    for (let i = 0; i < array.length; i++) {
      let line = (i + 1) + ''; // S.No as first column
      for (let j = 0; j < headerList.length; j++) {
        let key = headerList[j];
        let value = array[i][key];

        // If the value is a URL or long string, wrap it with quotes to handle commas and newlines
        if (typeof value === 'string' && value.includes(',')) {
          value = `"${value}"`;  // Wrap long text fields in quotes to preserve them properly
        }
        line += ',' + (value || ''); // Handle undefined or missing values
      }
      str += line + '\r\n';
    }

    return str;
  }

//drilldown

  onPieSliceSelect(event) {
    console.log(event.name, "event");
    let modalRef = null;
    let ThreatTypes = event.name;
    let name = this.deviceName
    let customer = this.customerName
    if (this.selectedItem != "custom" || this.selectedItem == "custom" && this.threat_start_time && this.threat_start_time) {

      let start_time = this.threat_start_time;
      let end_time = this.threat_end_time;
      if (this.selectedItem == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.threat_start_time);
        end_time = this.end_Time_UTC_Conversion(this.threat_end_time);
      }
      console.log(this.selectedItem, start_time, end_time, this.selectedDevice, ThreatTypes, "params for drill down");
      this.ThreatStatsService.getThreatTypesDrillDownData(this.selectedItem, start_time, end_time, this.selectedDevice,ThreatTypes).subscribe((res: any) => {
       // console.log(res, "res");
        if (res && res.length > 0) {
          this.ThreatStatsDetails = res;
          modalRef = this.modalService.open(ThreatDrilldownPopupComponent, { size: 'xl', backdrop: 'static' });
          modalRef.componentInstance.url = event.name;
          modalRef.componentInstance.DeviceName =name;
          modalRef.componentInstance.interval=  this.selectedItem;
          modalRef.componentInstance.report = "Threat Stats";
          modalRef.componentInstance.start_time = start_time
          modalRef.componentInstance.end_time = end_time
          modalRef.componentInstance.CustomerName = customer;
          modalRef.componentInstance.ThreatStatsDetails = this.ThreatStatsDetails;
          modalRef.componentInstance.isDark = this.isDark;
        } else {
          //this.toastr.error("No Data Found");
        }
      }
        , (err) => {
          console.error(err);
          //this.toastr.error("Error fetching threat stats details");
        });
    }
  }


  onPieSliceSelect2(event) {
    console.log(event.name, "event");
    let modalRef = null;
    let ThreatTypes = event.name;
    let customer = this.customerName
    let name = this.deviceName
    if (this.selectedItem3 != "custom" || this.selectedItem3 == "custom" && this.threat_start_time && this.threat_start_time) {

      let start_time = this.threat_start_time;
      let end_time = this.threat_end_time;
      if (this.selectedItem3 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.threat_start_time);
        end_time = this.end_Time_UTC_Conversion(this.threat_end_time);
      }
      console.log(this.selectedItem3, start_time, end_time, this.selectedDevice, ThreatTypes, "params for drill down");
      this.ThreatStatsService.getThreatTypesDrillDownData2(this.selectedItem3, start_time, end_time, this.selectedDevice,ThreatTypes).subscribe((res: any) => {
       console.log(res, "res");
        if (res && res.length > 0) {
          this.ThreatStatsDetails = res;
          modalRef = this.modalService.open(ThreatDrilldownPopupComponent, { size: 'xl', backdrop: 'static' });
          modalRef.componentInstance.url = event.name;
          modalRef.componentInstance.DeviceName =name;
          modalRef.componentInstance.interval=  this.selectedItem3;
          modalRef.componentInstance.report = " Malware Stats";
          modalRef.componentInstance.start_time = start_time
          modalRef.componentInstance.end_time = end_time
          modalRef.componentInstance.CustomerName = customer;
          modalRef.componentInstance.ThreatStatsDetails = this.ThreatStatsDetails;
          modalRef.componentInstance.isDark = this.isDark;
        } else {
          //this.toastr.error("No Data Found");
        }
      }
        , (err) => {
          console.error(err);
          //this.toastr.error("Error fetching threat stats details");
        });
    }
  }

  onPieSliceSelect3(event) {
    console.log(event.name, "event");
    let modalRef = null;
    let ThreatTypes = event.name;
    let customer = this.customerName
    let name = this.deviceName
    if (this.selectedItem2 != "custom" || this.selectedItem2 == "custom" && this.threat_start_time && this.threat_start_time) {

      let start_time = this.threat_start_time;
      let end_time = this.threat_end_time;
      if (this.selectedItem2 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.threat_start_time);
        end_time = this.end_Time_UTC_Conversion(this.threat_end_time);
      }
      console.log(this.selectedItem2, start_time, end_time, this.selectedDevice, ThreatTypes, "params for drill down");
      this.ThreatStatsService.getThreatTypesDrillDownData3(this.selectedItem2, start_time, end_time, this.selectedDevice,ThreatTypes).subscribe((res: any) => {
       console.log(res, "res");
        if (res && res.length > 0) {
          this.ThreatStatsDetails = res;
          modalRef = this.modalService.open(ThreatDrilldownPopupComponent, { size: 'xl', backdrop: 'static' });
          modalRef.componentInstance.url = event.name;
          modalRef.componentInstance.DeviceName =name;
          modalRef.componentInstance.interval=  this.selectedItem2;
          modalRef.componentInstance.report = "Protocols Stats";
          modalRef.componentInstance.start_time = start_time
          modalRef.componentInstance.end_time = end_time
          modalRef.componentInstance.CustomerName = customer;
          modalRef.componentInstance.ThreatStatsDetails = this.ThreatStatsDetails;
          modalRef.componentInstance.isDark = this.isDark;
        } else {
          //this.toastr.error("No Data Found");
        }
      }
        , (err) => {
          console.error(err);
          //this.toastr.error("Error fetching threat stats details");
        });
    }
  }


  onPieSliceSelect4(event) {
    console.log(event.name, "event");
    let modalRef = null;
    let ThreatTypes = event.name;
    let customer = this.customerName
    let name = this.deviceName
    if (this.selectedItem5 != "custom" || this.selectedItem5 == "custom" && this.threat_start_time && this.threat_start_time) {

      let start_time = this.threat_start_time;
      let end_time = this.threat_end_time;
      if (this.selectedItem5 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.threat_start_time);
        end_time = this.end_Time_UTC_Conversion(this.threat_end_time);
      }
      console.log(this.selectedItem5, start_time, end_time, this.selectedDevice, ThreatTypes, "params for drill down");
      this.ThreatStatsService.getThreatTypesDrillDownData4(this.selectedItem5, start_time, end_time, this.selectedDevice,ThreatTypes).subscribe((res: any) => {
       console.log(res, "res");
        if (res && res.length > 0) {
          this.ThreatStatsDetails = res;
          modalRef = this.modalService.open(ThreatDrilldownPopupComponent, { size: 'xl', backdrop: 'static' });
          modalRef.componentInstance.url = event.name;
          modalRef.componentInstance.DeviceName =name;
          modalRef.componentInstance.interval=  this.selectedItem5;
          modalRef.componentInstance.report = "Destinations Stats";
          modalRef.componentInstance.start_time = start_time
          modalRef.componentInstance.end_time = end_time
          modalRef.componentInstance.CustomerName = customer;
          modalRef.componentInstance.ThreatStatsDetails = this.ThreatStatsDetails;
          modalRef.componentInstance.isDark = this.isDark;
        } else {
          //this.toastr.error("No Data Found");
        }
      }
        , (err) => {
          console.error(err);
          //this.toastr.error("Error fetching threat stats details");
        });
    }
  }

  onPieSliceSelect5(event) {
    console.log(event.name, "event");
    let modalRef = null;
    let ThreatTypes = event.name;
    let customer = this.customerName
    let name = this.deviceName
    if (this.selectedItem4 != "custom" || this.selectedItem4 == "custom" && this.threat_start_time && this.threat_start_time) {

      let start_time = this.threat_start_time;
      let end_time = this.threat_end_time;
      if (this.selectedItem4 == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.threat_start_time);
        end_time = this.end_Time_UTC_Conversion(this.threat_end_time);
      }
      console.log(this.selectedItem4, start_time, end_time, this.selectedDevice, ThreatTypes, "params for drill down");
      this.ThreatStatsService.getThreatTypesDrillDownData5(this.selectedItem4, start_time, end_time, this.selectedDevice,ThreatTypes).subscribe((res: any) => {
       console.log(res, "res");
        if (res && res.length > 0) {
          this.ThreatStatsDetails = res;
          modalRef = this.modalService.open(ThreatDrilldownPopupComponent, { size: 'xl', backdrop: 'static' });
          modalRef.componentInstance.url = event.name;
          modalRef.componentInstance.DeviceName =name;
          modalRef.componentInstance.interval=  this.selectedItem4;
          modalRef.componentInstance.report = "Sources Stats";
          modalRef.componentInstance.start_time = start_time
          modalRef.componentInstance.end_time = end_time
          modalRef.componentInstance.CustomerName = customer;
          modalRef.componentInstance.ThreatStatsDetails = this.ThreatStatsDetails;
          modalRef.componentInstance.isDark = this.isDark;
        } else {
          //this.toastr.error("No Data Found");
        }
      }
        , (err) => {
          console.error(err);
          //this.toastr.error("Error fetching threat stats details");
        });
    }
  }

}
