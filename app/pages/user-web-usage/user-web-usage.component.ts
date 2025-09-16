import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { UserOverallStats } from './userStatsOverall';
import { UserWebUsageService } from './user-web-usage.service';
import { LocalS } from 'app/auth/utils/Locstorage';
import { NbThemeService, NbToastrService } from '@nebular/theme';
import { DatePipe } from '@angular/common';
import { LocalDataSource } from 'ng2-smart-table';
import { AnalyticsService } from '../analytics/analytics.service';
import { timePeriods, timePeriods1, timePeriods2, timePeriods3 } from './timePeriods';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserWebDetailsComponent } from './user-web-details/user-web-details.component';
import { formatDate } from '@angular/common';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
const htmlToPdfmake = require("html-to-pdfmake");
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
import 'echarts/map/js/world'
import { MaxScreenPopUpComponent } from './max-screen-popup/maxScreenPopUp.component';
import { SiemComplianceData } from '../siem-stats-pages/siem-compliance-reports/siem-compliance-data';
import { SiemComplianceAlertDetailsComponent } from '../siem-stats-pages/siem-compliance-reports/siem-compliance-alert-details/siem-compliance-alert-details.component';
import { SiemComplianceAlertData } from '../siem-stats-pages/siem-compliance-reports/siem-compliance-alert-data';
import { LicenseInfoService } from '../ev3-dashboard/ev3-dashboard.service';
import { UserWebDetailsService } from './user-web-details/user-web-details.service';
import { CustomerName } from '../details-pages/customerData';


@Component({
  selector: 'user-web-usage',
  templateUrl: './user-web-usage.component.html',
  styleUrls: ['./user-web-usage.component.scss'],
  providers: [LocalS]
})
export class UserWebUsageComponent implements AfterViewInit, OnDestroy {
  colorPalette = ['#9FE6B8', '#459fff', '#96BFFF', '#37A2DA', '#fb7293', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3'];
  colorPalette6 = ["#bc5090", "#ff7f0f", "#59508d", "#2ca02b", "#eb5f5e", "#d62727", "#ffb400", "#9467be", "#133f5c", "#8c554a", "#8c554a", "#e377c2", "#2f86eb", "#7f7f7f", "#26494e", "#bbbd21", "#5558eb", "#16bece", "#7c00b2"]
  colorPalette5 = ['#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', "#76c8c8", "#98d1d1", "#badbdb", "#dedad2", "#e4bcad", "#8c554a", "#e377c2", "#2f86eb", "#7f7f7f",];
  colorPalette1 = ["#54bebe", "#76c8c8", "#98d1d1", "#badbdb", "#dedad2", "#e4bcad", '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', "#df979e", "#d7658b", "#c80064", "#ffb400", "#d2980d", "#a57c1b", "#786028", "#363445", "#48446e", "#5e569b", "#776bcd", "#9080ff"];
  colorPalette2 = ["#bc5090", '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', "#ff7f0f", "#59508d", "#ff7f0f", "#59508d", "#503f3f", "#333333", "#3c4e4b", "#466964", "#599e94", "#6cd4c5", "#e27c7c", "#a86464", "#6d4b4b", "#776bcd", "#9080ff", "#eb5f5e", "#d62727", "#7c00b2", "#8c554a", "#e377c2", "#2f86eb",];
  colorPalette3 = ["#1984c5", "#22a7f0", '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', "#63bff0", "#a7d5ed", "#e2e2e2", "#e1a692", "#de6e56", "#e14b31", "#c23728", "#2f86eb", "#7f7f7f", "#26494e", "#bbbd21", "#5558eb", "#16bece"];
  colorPalette4 = ["#a57c1b", '#32C5E9', '#67E0E3', "#ff7f0f", "#786028", "#363445", "#48446e", '#37A2DA', '#32C5E9', '#67E0E3', "#ff7f0f", "#59508d", "#ff7f0f", "#59508d", "#2ca02b", "#5e569b", "#776bcd", "#9080ff", "#ffb400", "#d2980d", "#59508d", "#2ca02b", "#eb5f5e", "#d62727", "#ffb400", "#9467be", "#133f5c", "#8c554a", "#a57c1b", "#786028", "#363445", "#8c554a", "#8c554a", "#e377c2", "#2f86eb", "#7f7f7f", "#26494e", "#bbbd21", "#5558eb", "#16bece", "#7c00b2", "#48446e", "#5e569b", "#776bcd", "#9080ff"];

  source: any;
  source1: any;
  theme: any;
  themeOption: any;
  themeOption1: any;
  themeOption2: any;
  themeOption3: any;
  isDark = false;
  time: any;

  selectedDevice = "";
  selectedCustomer = "";
  selectedUser = ''
  selectedUserName = ''
  defaultEchart: any

  grid = {
    left: '6%',
    right: '7%',
    top: '2',
    bottom: '7',
    containLabel: true,
  };

  timeIntervals = timePeriods;
  selectedItem = this.timeIntervals[0].value;
  sourceIPs = [];

  loading = false;
  loading1 = false;
  loading2 = false;
  loading3 = false;
  loading4 = false;
  loading5 = false;
  loading6 = false;
  loading7 = false;
  loading8 = false;
  loading9 = false;
  loading10 = false;
  loading11 = false;
  loading12 = false;
  loading13 = false;
  loading14 = false;

  userOverallInstance: any;
  userCategories = [];
  userOverallOption: any;
  userOverallData = [];

  webfilterInstance: any;
  webfilterUsers = [];
  webfilterData = [];
  webfilterOptions: any;

  threatInstance: any;
  threatUsers = [];
  threatData = [];
  threatOptions: any;

  dnsfilterInstance: any;
  dnsfilterUsers = [];
  dnsfilterData = [];
  dnsfilterOptions: any;

  idsInstance: any;
  idsUsers = [];
  idsData = [];
  idsOptions: any;

  sessionsInstance: any;
  sessionsUsers = [];
  sessionsData = [];
  sessionsOptions: any;

  alertLevelInstance: any;
  alertLevels = [];
  alertLevelOptions: any;
  alertLevelData = [];
  alerthighlight = {}

  dummyInstance: any;
  dummyInstance1: any;
  dummyInstance2: any;
  dummyInstance3: any;
  dummyInstance4: any;

  pciDataTime = [];
  pciDataSeries = [];
  pcialerts = [];
  pcialertsCountData = [];
  pcialertCountInstance: any;
  pcialertNumbers: any;
  pcialertEvolLegend = [];

  gdprDataTime = [];
  gdprDataSeries = [];
  gdpralerts = [];
  gdpralertsCountData = [];
  gdpralertCountInstance: any;
  gdpralertNumbers: any;
  gdpralertEvolLegend = [];

  gpgDataTime = [];
  gpgDataSeries = [];
  gpgalerts = [];
  gpgalertsCountData = [];
  gpgalertCountInstance: any;
  gpgalertNumbers: any;
  gpgalertEvolLegend = [];

  nistDataTime = [];
  nistDataSeries = [];
  nistalerts = [];
  nistalertsCountData = [];
  nistalertsTimeStamp = [];
  nistalertCountInstance: any;
  nistalertNumbers: any;
  nistalertEvolLegend = [];

  hipaDataTime = [];
  hipaDataSeries = [];
  hipaalerts = [];
  hipaalertsCountData = [];
  hipaalertCountInstance: any;
  hipaalertNumbers: any;
  hipaalertEvolLegend = [];

  tscDataTime = [];
  tscDataSeries = [];
  tscalerts = [];
  tscalertsCountData = [];
  tscalertCountInstance: any;
  tscalertNumbers: any;
  tscalertEvolLegend = [];

  DNSBlacklistIPInstance: any;
  DNSBlacklistIPOptions: any;
  DNSDNSBlacklistIPs = []
  DNSBlacklistIPData = [];

  idsAlertsInstance: any;
  idsAlertsOptions: any;
  idsAlerts = [];
  idsAlertsData = [];
  totalCapacity = 100;

  appUsageInstance: any;
  applications = [];
  appUsageOptions: any;
  appVisibilityData = [];

  mapInstance: any;
  mapOptions: any;
  targetDeviceData = {};
  attackData = [];
  attackLines = [];
  targetDevice = [];

  DLPThreatsInstance: any;
  DLPThreatsOptions: any;
  DLPThreats = [];
  DLPThreatsData = [];

  threatNames = [];
  threatNameData = [];
  threatNameInstance: any;
  threatNameOptions: any;

  sslVPNUsageInstance: any;
  sslVPNUsageOptions: any;
  sslVPNUsageData: any;
  sslVPNUser = [];
  sslVPNLoginHours = [];
  sslVPNLoginInstance: any
  sslVPNLoginOptions: any

  baseOptions = {
    tooltip: {
      trigger: "item",
      formatter: "{b}: {c}",
    },
    legend: {
      orient: "horizontal",
      left: "center",
      top: "80%",
    },
  };

  baseOptions1 = { //pie charts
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
      data: this.alertLevels,
      selected: this.alerthighlight
    },
    grid: this.grid,
    series: [{
      name: 'Applications',
      type: 'pie',
      radius: '80%', // Reduce size to fit better
      center: ['40%', '50%'],
      startAngle: 180,
      clockwise: false,
      data: this.alertLevelData,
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
  }

  baseOptions2 = { //bar chart
    color: this.colorPalette1,
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: true,
      orient: 'horizontal',
      type: 'scroll',
      padding: [
        5,  // up
        5, // right
        5,  // down
        250, // left
      ]
    },
    grid: {
      left: '3%',
      right: '15%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      name: 'Date Hr',
      axisTick: false,
      nameLocation: 'middle',
      nameGap: 18,
      axisLabel: {
        fontSize: 10,
      },
      data: this.pciDataTime,
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}',
        fontSize: 10,
      },
      name: 'Alerts',
      nameLocation: 'middle',
      nameGap: 40
    },
    series: [{
      name: 'PCI Compliances',
      type: 'bar',
    }]
  };

  baseOptions3 = { //bar chart for regular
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
      left: "left",
      top: "bottom",
      itemSize: 12,
    },
    grid: this.grid,
    xAxis: {
      axisTick: false,
      axisLabel: {
        interval: 0,
        rotate: 15
      },
      data: this.applications,
    },
    yAxis: {
      axisLabel: {
        formatter: '{value}'
      }
    },
    series: [{
      name: 'Application Usage',
      type: 'bar',
      data: this.appVisibilityData,
      barWidth: '60%',
      label: {
        show: true,
        formatter: (params: any) => params.value
      },
    }],
    dataZoom: [
      {
        type: 'inside',
        start: 0,
        end: 50
      },
      {
        start: 0,
        end: 50
      }
    ],
  };

  baseOptions4 = { // geo chart for ddos
    tooltip: {
      show: true,
    },
    legend: {
      show: false
    },
    geo: {
      map: 'world',
      roam: true,
      zoom: 1.5,
      label: { show: false }
    },

    series: [
      {
        type: 'scatter',  // ✅ Required
        coordinateSystem: 'geo',
        data: this.attackData,
        //symbol: "image://https://w7.pngwing.com/pngs/515/548/png-transparent-skull-and-crossbones-danger-sign-wikimedia-commons-head-skull-and-crossbones-thumbnail.png",
        symbol: "image://https://img.freepik.com/premium-vector/black-silhouette-skull-vector-simple-skull-icon-vector_1036998-3959.jpg",
        symbolSize: (val: any) => Math.log(val[2]) * 5,
        label: { show: false },
        emphasis: { label: { show: false } },
      },
      {
        type: 'lines',  // ✅ Required
        coordinateSystem: 'geo',
        data: this.attackLines,
        lineStyle: {
          width: 2,
          curveness: 0.3
        },
        effect: {
          show: true,
          trailLength: 0.2,
          symbol: 'arrow',
          symbolSize: 8
        }
      },
      {
        type: 'scatter',  // ✅ Required
        coordinateSystem: 'geo',
        data: this.targetDevice,
        //symbol: "image://https://www.jenne.com/media/1327/fatpipe_logo.png",
        symbol: "image://assets/images/favicon.png",
        symbolSize: 25,
        label: { show: false },
        emphasis: { label: { show: false } },
      }
    ]
  };

  overAlloption = {
    color: ['#9d96f5', '#459fff', '#e7bcf3', '#67E0E3', '#fb7293', '#9FE6B8'], // Color palette for the bars
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      // formatter: function (params) {
      //   var result = params.seriesName + '</br>';
      //   result += params.marker + 'Count' + ": " + params.value + "</br>";
      //   return result;
      // },
    },
    legend: {
      show: true,
      orient: 'vertical',
      right: '5%', // Add some margin from the right edge
      top: 'middle', // Vertically center the legend
      itemGap: 15, // Space between legend items
      itemWidth: 14, // Explicit icon width
      itemHeight: 14, // Explicit icon height
      textStyle: {
        width: 100, // Fixed width for text
        overflow: 'truncate' // Truncate long text
      }
    },
    grid: {
      left: '15%',
      right: '15%', // Increase right margin to make space for legend
      top: '5%',
      bottom: '8%',
      containLabel: false // Set to false for better control
    },

    yAxis: {
      name: "Hits",
      type: 'value',
      nameLocation: 'center',
      nameRotate: 90,
      nameGap: 10,
    },
    xAxis: {
      nameLocation: 'middle',
      nameGap: 30,
      type: 'category', // X-axis type is category (IP addresses)
      data: this.selectedUser, // X-axis data is the array of unique IPs
      axisLabel: {
        interval: 0, // Show all x-axis labels
        rotate: 10  // Rotate the labels for better readability
      }
    },
    series: [{
      type: 'bar',
      stack: 'total',
      barWidth: '20%',
      label: {
        show: true,
        position: 'top', // Move labels above bars
        formatter: (params: any) => params.value
      },
      data: this.userOverallData
    }],
  };

  webfilterOption = {
    color: '#459fff',
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        var result = params[0].axisValueLabel + "</br>";
        params.forEach(function (item) {
          result += item.marker + 'Count' + ": " + item.value + "</br>";
        });
        return result;
      },
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: true,
      selectedMode: false
    },
    grid: this.grid,
    yAxis: {
      name: "Hits",
      type: 'value',
      nameLocation: 'center',
      nameRotate: 90,
      nameGap: 50,
    },
    xAxis: {
      type: 'category',
      data: this.webfilterData.map((user, index) => {
        return user.key;
      }),
      axisLabel: {
        interval: 0,
        rotate: 10
      },
    },
    series: [{
      type: 'bar',
      stack: 'total',
      barWidth: '60%',
      label: {
        show: true,
        formatter: (params: any) => params.value
      },
      data: this.webfilterData
    }],
    // dataZoom: [{ type: 'inside' }, { }],
    dataZoom: [
      {
        type: 'inside',
        start: 0,
        end: 30
      },
      {
        start: 0,
        end: 30
      }
    ],
  }

  sessionsOption = {
    color: '#9d96f5',
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        var result = params[0].axisValueLabel + "</br>";
        params.forEach(function (item) {
          result += item.marker + 'Count' + ": " + item.value + "</br>";
        });
        return result;
      },
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: true,
      selectedMode: false
    },
    grid: this.grid,
    yAxis: {
      name: "Hits",
      type: 'value',
      nameLocation: 'center',
      nameRotate: 90,
      nameGap: 50,
    },
    xAxis: {
      type: 'category',
      data: this.sessionsData.map((user, index) => {
        return user.key;
      }),
      axisLabel: {
        interval: 0,
        rotate: 25
      },
    },
    series: [{
      type: 'bar',
      stack: 'total',
      barWidth: '60%',
      label: {
        show: true,
        formatter: (params: any) => params.value
      },
      data: this.sessionsData
    }],
    dataZoom: [{ type: 'inside' }, {}],
    // dataZoom: [
    //   {
    //     type: 'inside',
    //     start: 0,
    //     end: 10
    //   },
    //   {
    //     start: 0,
    //     end: 10
    //   }
    // ],
  }

  dnsfilterOption = {
    color: '#67E0E3',
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        var result = params[0].axisValueLabel + "</br>";
        params.forEach(function (item) {
          result += item.marker + 'Count' + ": " + item.value + "</br>";
        });
        return result;
      },
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: true,
      selectedMode: false
    },
    grid: this.grid,
    yAxis: {
      name: "Hits",
      type: 'value',
      nameLocation: 'center',
      nameRotate: 90,
      nameGap: 50,
    },
    xAxis: {
      type: 'category',
      data: this.dnsfilterData.map((user, index) => {
        return user.key;
      }),
      axisLabel: {
        interval: 0,
        rotate: 10
      },
    },
    series: [{
      type: 'bar',
      stack: 'total',
      barWidth: '60%',
      label: {
        show: true,
        formatter: (params: any) => params.value
      },
      data: this.dnsfilterData
    }]
  }

  threatOption = {
    color: '#fb7293',
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        var result = params[0].axisValueLabel + "</br>";
        params.forEach(function (item) {
          result += item.marker + 'Count' + ": " + item.value + "</br>";
        });
        return result;
      },
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: true,
      selectedMode: false
    },
    grid: this.grid,
    yAxis: {
      name: "Hits",
      type: 'value',
      nameLocation: 'center',
      nameRotate: 90,
      nameGap: 50,
    },
    xAxis: {
      type: 'category',
      data: this.threatData.map((user, index) => {
        return user.key;
      }),
      axisLabel: {
        interval: 0,
        rotate: 10,
        nameLocation: 'middle',
        nameGap: 50,
      },
    },
    series: [{
      type: 'bar',
      stack: 'total',
      barWidth: '60%',
      label: {
        show: true,
        formatter: (params: any) => params.value
      },
      data: this.threatData
    }],
    dataZoom: [
      {
        type: 'inside',
        start: 0,
        end: 10
      },
      {
        start: 0,
        end: 10
      }
    ],
  }

  idsOption = {
    color: '#e7bcf3',
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        var result = params[0].axisValueLabel + "</br>";
        params.forEach(function (item) {
          result += item.marker + 'Count' + ": " + item.value + "</br>";
        });
        return result;
      },
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: true,
      selectedMode: false
    },
    grid: this.grid,
    yAxis: {
      name: "Hits",
      type: 'value',
      nameLocation: 'center',
      nameRotate: 90,
      nameGap: 50,
    },
    xAxis: {
      type: 'category',
      data: this.idsData.map((user, index) => {
        return user.key;
      }),
      axisLabel: {
        interval: 0,
        rotate: 10
      },
    },
    series: [{
      type: 'bar',
      stack: 'total',
      barWidth: '60%',
      label: {
        show: true,
        formatter: (params: any) => params.value
      },
      data: this.idsData
    }]
  }

  sslvpnoption = {
    color: this.colorPalette1,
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
      show: true,
      orient: 'vertical',
      type: 'scroll',
      top: '0%',
      right: '0%',
    },
    grid: {
      left: '15%',
      right: '5%',
      bottom: '3%',
      top: '3%',
      containLabel: true
    },
    xAxis: {
      data: this.sslVPNUser,
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}',
        fontSize: 10,
      },
      name: 'Usage',
      nameLocation: 'middle',
      nameGap: 65
    },
    series: [{
      type: 'bar',
      data: [],
    }]
  }

  sslvpnloginoption = {
    color: this.colorPalette,
    tooltip: {
      trigger: 'item',
      formatter: function (params) {
        console.log(params, 'params')
        var result = params[0].axisValueLabel + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName;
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
      data: this.sslVPNUser,
    },
    grid: this.grid,
    series: [{
      type: 'pie',
      radius: '80%', // Reduce size to fit better
      center: ['40%', '50%'],
      startAngle: 180,
      clockwise: false,
      data: this.sslVPNLoginHours,
      tooltip: {
        formatter: '{b}'
      },
      label: {
        formatter: "{b}",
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
  }

  idsAlertsOption = this.baseOptions
  alertsleveloptions = this.baseOptions1
  pcioptions = this.baseOptions2;
  gdproptions = this.baseOptions2;
  nistoptions = this.baseOptions2;
  hipaoptions = this.baseOptions2;
  tscoptions = this.baseOptions2;
  gpgoptions = this.baseOptions2
  appUsageOption = this.baseOptions3
  dlpthreatsOption = this.baseOptions1
  blackListOptions = this.baseOptions1
  threatTypeOption = this.baseOptions1

  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };
  sub: any;
  themeSub: any;
  uploadDownloadVisible = false;
  timeFormat: any;

  user_start_time = '';
  user_end_time = '';
  customerName: string;
  deviceName: string;

  license: string = ''

  constructor(private analyticsService: AnalyticsService, private userwebusageservice: UserWebUsageService, private themeService: NbThemeService, public datepipe: DatePipe, private toastrService: NbToastrService, private modalService: NgbModal, private licenseService: LicenseInfoService, private userdetailsservice: UserWebDetailsService) {
    this.source = new LocalDataSource();
    this.getTheme();
    this.getLicense()
  }

  getTheme() {
    this.theme = LocalS.getCurrentTheme();
    return this.theme;
  }

  getLicense() {
    this.license = LocalS.getMenuDetails()
  }

  ngAfterViewInit() {
    this.getTimePeriod()
    this.timeFormat = LocalS.getCurrentTime();

    this.time = this.analyticsService.currentTime.subscribe((value: string) => {
      if (value != null) {
        this.reloadCurrentPage()
      }
    })

    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.selectedDevice = value;
        this.getCustomerName();
        this.deviceName = LocalS.getInstanceName()
        // this.getDDOSAttacks()
      }
    });

    this.analyticsService.currentUser.subscribe((data: any) => {
      const { userIp, userName } = data;
      this.selectedUser = userIp
      this.selectedUserName = userName
      if (userIp && userName) {
        this.selectedUser = userIp
        this.selectedUserName = userName
        this.getData();
        this.getSSLVPNUsage()
        this.getIDSalertsCount()
        this.getDLPThreats()
        this.getApplicationUsage()
        this.getWebFilterData();
        this.getSessionsData()
        this.getDNSFilterData();
        this.getThreatData();
        this.getIDSData();
        this.getDNSBlacklistIPS()
        this.getThreatMalware()
        this.getAlertData()

        setTimeout(() => {
          this.getNISTCountChart();
          this.getHIPACountChart();
          this.getGDPRCountChart();
          this.getAlertNumbersChart();
          this.getTSCCountChart();
          this.getGPGCountChart();
        }, 1000);

      }
    })

    this.analyticsService.alertType.subscribe((data: any) => {
      if (data != null) {
        console.log(this.selectedUser, this.selectedUserName, 'selected user')
        if (this.selectedUser && this.selectedUserName) {
          this.sendAlertType(data)
        } else {
          this.toastrService.show('Please select a user', 'Error', { status: 'danger' });
        }
      }
    });

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      this.defaultEchart = config.variables.echarts;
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

      this.themeOption1 = { //pie chart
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

      this.themeOption2 = {  //theme options for circles
        backgroundColor: echartColors.bg,
        legend: {
          textStyle: { color: echartColors.textColor },
          pageTextStyle: { color: echartColors.textColor },
        },
        series: this.idsAlertsData.map((alert, index) => ({
          itemStyle: { color: alert.color },
          name: alert.name,
          type: "pie",
          radius: ["60%", "50%"], // Adjust thickness
          center: [(index * 18 + 12) + "%", "35%"], // Position dynamically
          data: [
            {
              value: this.totalCapacity,
              name: "Total Capacity",
              itemStyle: { color: this.isDark ? "rgba(255, 255, 255, 0.31)" : "#5c5757" },
              label: { show: false },
              labelLine: { show: false },
            },
            {
              value: alert.value,
              name: alert.name,
              itemStyle: { color: alert.color },
            },
          ],
          label: {
            position: "center",
            formatter: "{c}",
            fontSize: 14,
            fontWeight: "bold",
            color: echartColors.textColor, // Dynamically update based on theme
            show: true,
          },
          emphasis: {
            focus: "self",
            itemStyle: {
              shadowColor: echartColors.itemHoverShadowColor,
            }
          },
        })),
      };

      this.themeOption3 = { //theme options for geo map
        backgroundColor: echartColors.bg,
        legend: {
          textStyle: { color: echartColors.textColor },
          pageTextStyle: { color: echartColors.textColor }
        },

        geo: {
          itemStyle: {
            // Light grey background instead of pure white for better contrast
            areaColor: this.isDark ? '#333' : '#f5df87',
            // Softer grey borders instead of harsh black
            borderColor: this.isDark ? '#777' : 'rgba(0, 0, 0, 0.5)',
            borderWidth: 0.6
          },
          emphasis: {
            label: {
              show: true,
              // Dark grey text instead of pure black for better readability
              color: this.isDark ? '#fff' : 'rgba(0, 0, 0, 0.9)',
              fontSize: 12,
              fontWeight: 'bold'
            },
            itemStyle: {
              // Light blue hover effect to enhance visibility
              areaColor: this.isDark ? '#000' : 'rgba(100, 95, 95, 0.1)',
            }
          }
        },

        series: [
          {
            // Attack Points - Adjusting colors for different severity levels
            type: 'scatter',
            itemStyle: {
              color: this.isDark ? '#ff5252' : '#d32f2f' // Red for high-severity attacks
            }
          },
          {
            // Attack Lines - Showing intensity of attacks with a color gradient
            type: 'lines',
            lineStyle: {
              color: this.isDark ? '#ffab40' : '#ff7043', // Dark orange attack lines
              width: 3,
              curveness: 0.3
            },
            effect: {
              show: true,
              color: this.isDark ? '#ffab40' : '#ff7043', // Animated attack lines
              symbol: 'arrow',
              symbolSize: 6
            }
          },
          {
            // Target Device - Highlighting affected devices in green
            type: 'scatter',
            itemStyle: {
              color: this.isDark ? '#69f0ae' : '#43a047', // Green for target device
              borderColor: '#ffffff',
              borderWidth: 2
            }
          }
        ]
      };


      if (typeof this.userOverallInstance != 'undefined') {
        this.userOverallInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.userOverallInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.webfilterInstance != 'undefined') {
        this.webfilterInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.webfilterInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.sessionsInstance != 'undefined') {
        this.sessionsInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.sessionsInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.threatInstance != 'undefined') {
        this.threatInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.threatInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.dnsfilterInstance != 'undefined') {
        this.dnsfilterInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.dnsfilterInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.idsInstance != 'undefined') {
        this.idsInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.idsInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.alertLevelInstance != 'undefined') {
        this.alertLevelInstance.setOption(this.themeOption1);
      } else {
        setTimeout(() => { this.alertLevelInstance.setOption(this.themeOption1); }, 1000);
      }
      if (typeof this.DNSBlacklistIPInstance != 'undefined') {
        this.DNSBlacklistIPInstance.setOption(this.themeOption1);
      } else {
        setTimeout(() => { this.DNSBlacklistIPInstance.setOption(this.themeOption1); }, 1000);
      }
      if (typeof this.idsAlertsInstance != 'undefined') {
        this.idsAlertsInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.idsAlertsInstance.setOption(this.themeOption2); }, 1000);
      }
      if (typeof this.appUsageInstance != 'undefined') {
        this.appUsageInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.appUsageInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.mapInstance != 'undefined') {
        this.mapInstance.setOption(this.themeOption3);
      } else {
        setTimeout(() => { this.mapInstance.setOption(this.themeOption3); }, 1000);
      }
      if (typeof this.DLPThreatsInstance != 'undefined') {
        this.DLPThreatsInstance.setOption(this.themeOption1);
      } else {
        setTimeout(() => { this.DLPThreatsInstance.setOption(this.themeOption1); }, 1000);
      }
      if (typeof this.threatNameInstance != 'undefined') {
        this.threatNameInstance.setOption(this.themeOption1);
      } else {
        setTimeout(() => { this.threatNameInstance.setOption(this.themeOption1); }, 1000);
      }
      if (typeof this.sslVPNUsageInstance != 'undefined') {
        this.sslVPNUsageInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.sslVPNUsageInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.sslVPNLoginInstance != 'undefined') {
        this.sslVPNLoginInstance.setOption(this.themeOption1);
      } else {
        setTimeout(() => { this.sslVPNLoginInstance.setOption(this.themeOption1); }, 1000);
      }



      //siem compliance instances
      if (typeof this.pcialertCountInstance != 'undefined') {
        this.pcialertCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.pcialertCountInstance.setOption(this.themeOption); }, 1000);
      } if (typeof this.gdpralertCountInstance != 'undefined') {
        this.gdpralertCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.gdpralertCountInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.nistalertCountInstance != 'undefined') {
        this.nistalertCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.nistalertCountInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.hipaalertCountInstance != 'undefined') {
        this.hipaalertCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.hipaalertCountInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.tscalertCountInstance != 'undefined') {
        this.tscalertCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.tscalertCountInstance.setOption(this.themeOption); }, 1000);
      }
      if (typeof this.gpgalertCountInstance != 'undefined') {
        this.gpgalertCountInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.gpgalertCountInstance.setOption(this.themeOption); }, 1000);
      }
    });
  }

  onChartClick(event: any, type: any) {
    let start_time = '';
    let end_time = '';
    if (this.selectedItem == 'custom') {
      start_time = this.start_Time_UTC_Conversion(this.user_start_time);
      end_time = this.end_Time_UTC_Conversion(this.user_end_time);
    }

    const activeModal = this.modalService.open(UserWebDetailsComponent, { backdrop: 'static', windowClass: 'myCustomModalClass' });
    const data = { name: event.name, type: type, interval: this.selectedItem, device: this.selectedDevice, customer: this.customerName, start_time: start_time, end_time: end_time, deviceName: this.deviceName, user: this.selectedUser };

    if (event.data.chart == 'alerts') {
      data['level'] = event.name.split('-')[1]
    }
    activeModal.componentInstance.data = data;
    activeModal.result.then(res => {
      if (res != false) {

      }
    });

  }

  onStackClick(params: any, interval: string) {
    console.log(this.userCategories)
    let start_time = '';
    let end_time = '';
    if (interval == 'custom') {
      start_time = this.start_Time_UTC_Conversion(this.user_start_time);
      end_time = this.end_Time_UTC_Conversion(this.user_end_time);
    }
    const activeModal = this.modalService.open(UserWebDetailsComponent, { backdrop: 'static', windowClass: 'myCustomModalClass' });
    const data = { name: params.name, stats_name: params.seriesName, type: 'app', interval: interval, device: this.selectedDevice, customer: this.customerName, start_time: start_time, end_time: end_time, deviceName: this.deviceName, categories: this.userCategories };
    activeModal.componentInstance.data = data;
    activeModal.result.then(res => {
      if (res != false) {

      }
    });
  }

  shouldFetchData() {
    return this.selectedItem != 'custom' || (this.selectedItem == 'custom' && this.user_start_time && this.user_end_time);
  }

  buildSeries(categories: any[], result: any[]) {
    const dataMap: Record<string, number> = {};

    result.forEach(item => {
      dataMap[item.name] = parseInt(item.value, 10) || 0;
    });

    return categories.map(category => ({
      name: category.charAt(0).toUpperCase() + category.slice(1),
      type: 'bar',
      stack: 'total', // Enable stacking
      barWidth: '60%',
      emphasis: { focus: 'series' },
      label: {
        show: true,
        color: 'black',
        formatter: (params: any) => params.value
      },
      data: [dataMap[category] || 0] // ✅ Single value array since we have one src_ip
    }));
  }

  getData() {
    if (this.shouldFetchData()) {
      this.loading = true;
      this.userCategories = [];
      this.userOverallData = [];

      const [start_time, end_time] = this.getStartEndTime();
      this.userwebusageservice.getUserOverallData(this.selectedItem, start_time, end_time, this.selectedDevice, this.selectedUser).subscribe((data: any) => {
        data.forEach(obj => {
          if (obj.data.length > 0) {
            this.userCategories.push(obj.category);
            this.userOverallData.push({ name: obj.category, value: obj.data[0].hits, src_ip: obj.data[0].src_ip });
          }
        });

        if (this.userOverallInstance) {
          this.userOverallInstance.setOption(this.overAlloption, true);
          this.userOverallInstance.setOption(this.themeOption);
        }

        this.userOverallOption = {
          tooltip: { trigger: 'axis' },
          xAxis: {
            type: 'category',
            data: [this.userOverallData[0]?.src_ip || 'N/A'] // ✅ Only one src_ip
          },
          yAxis: { type: 'value' },
          legend: { show: true },
          series: this.buildSeries(this.userCategories, this.userOverallData)
        };
        this.loading = false;
      });
    }
  }

  getIDSalertsCount() {
    this.loading9 = true
    this.idsAlerts = []
    this.idsAlertsData = []

    const [start_time, end_time] = this.getStartEndTime();
    const severityLevels = ["Low", "Minor", "Informational", "Major", "Critical"];
    const severityColors: { [key: string]: string } = {
      Low: "#3498DB",
      Minor: "#F1C40F",
      Informational: "#2ECC71",
      Major: "#E67E22",
      Critical: "#E74C3C",
    };

    this.userwebusageservice.getIDSAlertsCount(this.selectedItem, start_time, end_time, this.selectedDevice, this.selectedUser).subscribe((data) => {
      const severityMap: { [key: string]: number } = {};
      severityLevels.forEach((severity) => {
        severityMap[severity] = 0;
      });

      if (data.length > 0) {
        data.forEach((result: any) => {
          let severity = result.severity;
          severityMap[severity] = result.count;
        });
      }

      this.idsAlerts = Object.keys(severityMap);
      this.idsAlertsData = this.idsAlerts.map((severity) => ({
        name: severity,
        value: severityMap[severity],
        color: severityColors[severity] || "#E74C3C",
      }));

      if (this.idsAlertsInstance) {
        this.idsAlertsInstance.setOption(this.baseOptions, true);
        this.idsAlertsInstance.setOption(this.themeOption2);
      }

      this.idsAlertsOptions = {
        tooltip: {
          trigger: "item",
          formatter: "{b}: {c}",
        },
        legend: {
          orient: "horizontal",
          left: "center",
          top: "80%", // Position below the pie charts
          data: this.idsAlertsData.map(alert => alert.name), // ✅ Exclude "Total Capacity"
          textStyle: { color: this.defaultEchart.textColor },
        },
        series: this.idsAlertsData.map((alert, index) => (console.log(alert, 'Alert Data'), {
          type: 'pie',
          radius: ['60%', '50%'], // Adjust thickness
          center: [(index * 18 + 12) + '%', '35%'], // Position pies dynamically
          label: {
            position: 'center', // Move labels outside the pie
            formatter: `{c}`, // Show name and value
            fontSize: 14,
            fontWeight: 'bold',
            color: this.defaultEchart.textColor,
            show: true
          },
          data: [
            {
              value: this.totalCapacity,
              name: "Total Capacity",
              label: { show: false }, // Hide label
              labelLine: { show: false }, // Hide line
              tooltip: { show: false }, // Hide tooltip for Total Capacity
              itemStyle: { color: this.isDark ? "rgba(255, 255, 255, 0.31)" : "#5c5757" },
            },
            {
              value: alert.value,
              name: alert.name,
              itemStyle: { color: alert.color },
            },
          ]
        })),
      };
      this.loading9 = false;
    }, (error) => {
      console.log(error)
    })
  }

  getDLPThreats() {

    this.DLPThreats = []
    this.DLPThreatsData = []
    const [start_time, end_time] = this.getStartEndTime();

    this.loading12 = true
    this.userwebusageservice.getDLPthreatsCount(this.selectedItem, start_time, end_time, this.selectedDevice, this.selectedUser).subscribe((data: any) => {
      if (this.DLPThreatsInstance) {
        this.DLPThreatsInstance.setOption(this.dlpthreatsOption, true);
        this.DLPThreatsInstance.setOption(this.themeOption1);
      }
      if (data.length > 0) {
        data.forEach((result: any) => {
          this.DLPThreats.push(result.threat_category)
          this.DLPThreatsData.push({ name: result.threat_category, value: result.count })
        })
        this.DLPThreatsOptions = { color: this.colorPalette3, legend: { data: this.DLPThreats }, series: [{ data: this.DLPThreatsData }] };
      } else {
        this.DLPThreats = ["No Data"];
        this.DLPThreatsData = [{ name: "No Data", value: 0 }];
        this.DLPThreatsOptions = { color: this.colorPalette3, legend: { data: this.DLPThreats }, series: [{ data: this.DLPThreatsData }] };
      }
      this.loading12 = false
    })
  }

  getDDOSAttacks() {
    this.loading11 = true
    this.attackData = []
    this.targetDeviceData = {}
    this.attackLines = []
    this.targetDevice = []

    const [start_time, end_time] = this.getStartEndTime();

    this.userwebusageservice.getDDOSAttacks(this.selectedItem, start_time, end_time, this.selectedDevice).subscribe((data: any) => {
      if (this.mapInstance) {
        this.mapInstance.setOption(this.baseOptions4, true);
        if (this.themeOption3) {
          this.mapInstance.setOption(this.themeOption3);
        }
      } else {
        console.warn("ECharts mapInstance is not initialized yet.");
      }

      this.targetDeviceData = data[0].device_details
      if (data[0].ddos_attacks.length > 0) {
        data[0].ddos_attacks.forEach((result: any) => {
          this.attackData.push({
            name: result.country_name,
            value: [parseFloat(result.longitude), parseFloat(result.latitude), result.hit_count],
            ip: result.source_ip
          })
          this.targetDevice.push({
            name: `${this.targetDeviceData['city']}, ${this.targetDeviceData['country']}`,
            value: [this.targetDeviceData['longitude'], this.targetDeviceData['latitude'], 1]
          })
          this.attackLines.push({
            fromName: result.country_name,
            toName: `${this.targetDeviceData['city']}, ${this.targetDeviceData['country']}`,
            coords: [[parseFloat(result.longitude), parseFloat(result.latitude)], [this.targetDeviceData['longitude'], this.targetDeviceData['latitude']]]
          })
        })
        this.mapOptions = {
          tooltip: {
            formatter: (params: any) => {
              if (params.seriesName === 'Target Device') {
                return `Device Name: ${this.targetDeviceData['device_name']} <br/> ${this.targetDeviceData['city'] + `,` + this.targetDeviceData['country']}`
              } else {
                return `${params.data.ip} <br/> ${params.name}<br/>Hits: ${params.value[2]}`
              }
            },
          },
          series: [
            {
              name: 'DDoS Attacks',
              type: 'scatter',  // ✅ Required
              coordinateSystem: 'geo',
              data: this.attackData
            },
            {
              name: 'Attack Lines',
              type: 'lines',  // ✅ Required
              coordinateSystem: 'geo',
              data: this.attackLines,
              lineStyle: {
                width: 2
              },
              effect: {
                show: true,
                trailLength: 0.2,
                symbol: 'arrow',
                symbolSize: 8
              }
            },
            {
              name: 'Target Device',
              type: 'scatter',  // ✅ Required
              coordinateSystem: 'geo',
              data: this.targetDevice
            }
          ]
        };
      }
      this.loading11 = false
    })
  }

  getApplicationUsage() {
    this.applications = [];
    this.appVisibilityData = [];
    const [start_time, end_time] = this.getStartEndTime();
    this.loading10 = true

    this.userwebusageservice.getApplicationUsage(this.selectedItem, start_time, end_time, this.selectedDevice, this.selectedUser).subscribe((data: any) => {
      if (this.appUsageInstance) {
        this.appUsageInstance.setOption(this.baseOptions3, true);
        this.appUsageInstance.setOption(this.themeOption);
      }
      if (data.length != 0) {
        data.forEach(result => {
          this.applications.push(result.application);
          this.appVisibilityData.push({ value: (parseFloat(result.total_bytes) / 1000000).toFixed(2) });
        });

        this.appUsageOptions = { color: this.colorPalette2, xAxis: { data: this.applications }, series: [{ data: this.appVisibilityData }] };
      } else {
        this.applications = ["No Data"]
        this.appVisibilityData = [{ name: "No Data", value: 0 }]
        this.appUsageOptions = { color: this.colorPalette2, xAxis: { data: this.applications }, series: [{ data: this.appVisibilityData }] };
      }
      this.loading10 = false;
    })
  }

  getWebFilterData() {
    if (this.selectedDevice) {
      this.webfilterUsers = [];
      this.webfilterData = [];

      if (this.shouldFetchData()) {
        this.loading1 = true;
        const [start_time, end_time] = this.getStartEndTime();
        this.userwebusageservice.getUserWebFilterlData(this.selectedItem, start_time, end_time, this.selectedDevice, this.selectedUser).subscribe((data: UserOverallStats[]) => {
          if (this.webfilterInstance) {
            this.webfilterInstance.setOption(this.webfilterOption, true);
            this.webfilterInstance.setOption(this.themeOption);
          }
          if (data.length != 0) {
            data.forEach(result => {
              this.webfilterUsers.push(result.url);
              this.webfilterData.push({ value: result.hits });
            });
            this.webfilterOptions = { xAxis: { data: this.webfilterUsers }, series: [{ data: this.webfilterData }] };
          } else {
            this.defaultNoData('webfilterUsers', 'webfilterData', 'webfilterOptions');
          }
          this.loading1 = false;
        });
      } else {
        this.defaultNoData('webfilterUsers', 'webfilterData', 'webfilterOptions');
      }
    }
  }

  getSessionsData() {
    if (this.selectedDevice) {
      this.sessionsUsers = [];
      this.sessionsData = [];

      if (this.shouldFetchData()) {
        this.loading6 = true;
        const [start_time, end_time] = this.getStartEndTime();

        this.userwebusageservice.getUserApplicationlData(this.selectedItem, start_time, end_time, this.selectedDevice, this.selectedUser).subscribe((data: any[]) => {
          if (this.sessionsInstance) {
            this.sessionsInstance.setOption(this.sessionsOption, true);
            this.sessionsInstance.setOption(this.themeOption);
          }
          if (data.length != 0) {
            data.forEach(result => {
              this.sessionsUsers.push(result.application);
              this.sessionsData.push({ value: result.hits });
            });
            this.sessionsOptions = { xAxis: { data: this.sessionsUsers }, series: [{ data: this.sessionsData }] };
          } else {
            this.defaultNoData('sessionsUsers', 'sessionsData', 'sessionsOptions');
          }
          this.loading6 = false;
        });
      } else {
        this.defaultNoData('sessionsUsers', 'sessionsData', 'sessionsOptions');
      }
    }
  }

  getDNSFilterData() {
    if (this.selectedDevice) {
      this.dnsfilterUsers = [];
      this.dnsfilterData = [];

      if (this.shouldFetchData()) {
        this.loading2 = true;
        const [start_time, end_time] = this.getStartEndTime();

        this.userwebusageservice.getUserDNSFiltertData(this.selectedItem, start_time, end_time, this.selectedDevice, this.selectedUser).subscribe((data: UserOverallStats[]) => {
          if (this.dnsfilterInstance) {
            this.dnsfilterInstance.setOption(this.dnsfilterOption, true);
            this.dnsfilterInstance.setOption(this.themeOption);
          }
          if (data.length != 0) {
            data.forEach(result => {
              this.dnsfilterUsers.push(result.blacklist_data);
              this.dnsfilterData.push({ value: result.hits });
            });
            this.dnsfilterOptions = { xAxis: { data: this.dnsfilterUsers }, series: [{ data: this.dnsfilterData }] };
          } else {
            this.defaultNoData('dnsfilterUsers', 'dnsfilterData', 'dnsfilterOptions');
          }
          this.loading2 = false;
        });
      } else {
        this.defaultNoData('dnsfilterUsers', 'dnsfilterData', 'dnsfilterOptions');
      }
    }

  }

  getThreatData() {
    if (this.selectedDevice) {
      this.threatUsers = [];
      this.threatData = [];

      if (this.shouldFetchData()) {
        this.loading3 = true;
        const [start_time, end_time] = this.getStartEndTime();

        this.userwebusageservice.getUserThreatData(this.selectedItem, start_time, end_time, this.selectedDevice, this.selectedUser).subscribe((data: UserOverallStats[]) => {
          if (this.threatInstance) {
            this.threatInstance.setOption(this.threatOption, true);
            this.threatInstance.setOption(this.themeOption);
          }
          if (data.length != 0) {
            data.forEach(result => {
              this.threatUsers.push(result.threat_type);
              this.threatData.push({ value: result.hits });
            });
            this.threatOptions = { xAxis: { data: this.threatUsers }, series: [{ data: this.threatData }] };
          } else {
            this.defaultNoData('threatUsers', 'threatData', 'threatOptions');
          }
          this.loading3 = false;
        });
      } else {
        this.defaultNoData('threatUsers', 'threatData', 'threatOptions');
      }
    }
  }

  getIDSData() {
    if (this.selectedDevice) {
      this.idsUsers = [];
      this.idsData = [];

      if (this.shouldFetchData()) {
        this.loading4 = true;
        const [start_time, end_time] = this.getStartEndTime();

        this.userwebusageservice.getUserIDSData(this.selectedItem, start_time, end_time, this.selectedDevice, this.selectedUser).subscribe((data: UserOverallStats[]) => {
          if (this.idsInstance) {
            this.idsInstance.setOption(this.idsOption, true);
            this.idsInstance.setOption(this.themeOption);
          }
          if (data.length != 0) {
            data.forEach(result => {
              this.idsUsers.push(result.classtype);
              this.idsData.push({ value: result.hits });
            });
            this.idsOptions = { xAxis: { data: this.idsUsers }, series: [{ data: this.idsData }] };
          } else {
            this.defaultNoData('idsUsers', 'idsData', 'idsOptions');
          }
          this.loading4 = false;
        });
      } else {
        this.defaultNoData('idsUsers', 'idsData', 'idsOptions');
      }
    }
  }

  getDNSBlacklistIPS() {

    this.DNSBlacklistIPData = []
    this.DNSDNSBlacklistIPs = []

    const [start_time, end_time] = this.getStartEndTime();
    this.loading8 = true

    this.userwebusageservice.getDNSBlacklistIPS(this.selectedItem, start_time, end_time, this.selectedDevice, this.selectedUser).subscribe((data: any[]) => {
      if (this.DNSBlacklistIPInstance) {
        this.DNSBlacklistIPInstance.setOption(this.blackListOptions, true);
        this.DNSBlacklistIPInstance.setOption(this.themeOption1);
      }
      if (data.length > 0) {
        data.forEach((result: any) => {
          this.DNSDNSBlacklistIPs.push(result.blacklist_data);
          this.DNSBlacklistIPData.push({ name: result.blacklist_data, value: result.hits });
        });
        this.DNSBlacklistIPOptions = { color: this.colorPalette4, legend: { data: this.DNSDNSBlacklistIPs }, series: [{ data: this.DNSBlacklistIPData }] }
      } else {
        this.DNSBlacklistIPData = []
        this.DNSDNSBlacklistIPs = []
        this.DNSBlacklistIPData.push({ name: "No Blacklisted Ip's found", value: 0 });
        this.DNSDNSBlacklistIPs.push("No Blacklisted Ip's found");
        this.DNSBlacklistIPOptions = { color: this.colorPalette4, legend: { data: this.DNSDNSBlacklistIPs }, series: [{ data: this.DNSBlacklistIPData }] }
      }
      this.loading8 = false;
    })
  }

  getThreatMalware() {

    this.threatNames = []
    this.threatNameData = []

    const [start_time, end_time] = this.getStartEndTime();

    this.loading13 = true

    this.userwebusageservice.getThreatNames(this.selectedItem, start_time, end_time, this.selectedDevice, this.selectedUser).subscribe((data: any[]) => {
      if (this.threatNameInstance) {
        this.threatNameInstance.setOption(this.baseOptions1, true);
        this.threatNameInstance.setOption(this.themeOption1);
      }
      if (data.length > 0) {
        data.forEach((result: any) => {
          this.threatNames.push(result.threat_name);
          this.threatNameData.push({ name: result.threat_name, value: result.count });
        });
        this.threatNameOptions = { color: this.colorPalette5, legend: { data: this.threatNames }, series: [{ data: this.threatNameData }] }
      } else {
        this.threatNames = []
        this.threatNameData = []
        this.threatNames.push("No Threats detected");
        this.threatNameData.push({ name: "No Threats detected", value: 0 });
        this.threatNameOptions = { color: this.colorPalette5, legend: { data: this.threatNames }, series: [{ data: this.threatNameData }] }
      }
      this.loading13 = false;
    })
  }

  getAlertData() {
    if (this.selectedDevice) {
      this.alertLevels = [];
      this.alertLevelData = [];
      this.alerthighlight = {};

      if (this.shouldFetchData()) {
        const [start_time, end_time] = this.getStartEndTime();

        this.loading5 = true;
        this.userwebusageservice.getUserAlertLevelCount(this.selectedItem, start_time, end_time, this.selectedDevice, this.selectedUser).subscribe((data: any[]) => {
          if (this.alertLevelInstance) {
            this.alertLevelInstance.setOption(this.alertsleveloptions, true);
            this.alertLevelInstance.setOption(this.themeOption1);
          }

          if (data.length > 0) {
            data.forEach(result => {
              let label = `level-${result.alert_level}`
              this.alertLevels.push(label);
              this.alertLevelData.push({ name: label, value: result.count, chart: 'alerts' });
              this.alerthighlight[label] = true;
            });
            this.alertLevelOptions = { color: this.colorPalette, legend: { data: this.alertLevels }, series: [{ data: this.alertLevelData }] };
          } else {
            this.alertLevels = ["No alerts found"];
            this.alertLevelData = [{ name: "No alerts found", value: 0 }];
            this.alerthighlight["No Data"] = true;
            this.alertLevelOptions = { color: this.colorPalette, legend: { data: this.alertLevels, selected: this.alerthighlight }, series: [{ data: this.alertLevelData }] };
          }
          this.loading5 = false;
        })
      } else {
        this.alertLevels = ["No alerts found"];
        this.alertLevelData = [{ name: "No alerts found", value: 0 }];
        this.alerthighlight["No Data"] = true;
        this.alertLevelOptions = { color: this.colorPalette, legend: { data: this.alertLevels, selected: this.alerthighlight }, series: [{ data: this.alertLevelData }] };
      }
    }
  }

  getSSLVPNUsage() {
    this.sslVPNUser = [];
    this.sslVPNUsageData = { bytes_in: [], bytes_out: [] };
    this.sslVPNLoginHours = []
    this.loading14 = true

    if (this.shouldFetchData()) {
      const [start_time, end_time] = this.getStartEndTime();

      this.userwebusageservice.getSSlVPNStats(this.selectedItem, start_time, end_time, this.selectedDevice, this.selectedUserName).subscribe((data: any) => {
        if (this.sslVPNUsageInstance) {
          this.sslVPNUsageInstance.setOption(this.sslvpnoption, true);
          this.sslVPNUsageInstance.setOption(this.themeOption);
        }
        if (this.sslVPNLoginInstance) {
          this.sslVPNLoginInstance.setOption(this.sslvpnloginoption, true);
          this.sslVPNLoginInstance.setOption(this.themeOption1);
        }

        if (data.length > 0) {
          data.forEach((result: any) => {
            let bytesin = (parseFloat(result.bytes_in) / (1024 * 1024)).toFixed(2); // Convert to MB
            let bytesout = (parseFloat(result.bytes_out) / (1024 * 1024)).toFixed(2); // Convert to MB

            this.sslVPNUser.push(result.username);
            this.sslVPNUsageData.bytes_in.push({ name: result.username, value: bytesin });
            this.sslVPNUsageData.bytes_out.push({ name: result.username, value: bytesout });
            this.sslVPNLoginHours.push({ name: `${result.username}: ${result.login_hours.hours ? result.login_hours.hours : '00'}h ${result.login_hours.minutes ? result.login_hours.minutes : '00'}m`, value: 1 });
          });
          this.sslVPNUsageOptions = {
            color: ['#42A5F5', '#FFA726'],
            tooltip: { trigger: 'axis' },
            legend: { data: ['Bytes In', 'Bytes Out'] }, // Keep legend for actual data
            xAxis: {
              data: this.sslVPNUser,
            },
            yAxis: { type: 'value' },
            series: [
              {
                name: 'Bytes In',
                type: 'bar',
                barWidth: '20%',
                data: this.sslVPNUsageData.bytes_in.map(d => d.value)
              },
              {
                name: 'Bytes Out',
                type: 'bar',
                barWidth: '20%',
                data: this.sslVPNUsageData.bytes_out.map(d => d.value)
              }
            ]
          };
          this.sslVPNLoginOptions = { color: this.colorPalette3[2], legend: { data: this.sslVPNUser }, series: [{ data: this.sslVPNLoginHours }], }

        } else {
          this.sslVPNUser = ["No Data"];
          this.sslVPNUsageData.bytes_in = [{ name: "No Data", value: "0" }];
          this.sslVPNUsageData.bytes_out = [{ name: "No Data", value: "0" }];
          this.sslVPNLoginHours = [{ name: "No Data", value: 0 }];
          this.sslVPNUsageOptions = {
            legend: { data: [] },
            xAxis: { data: this.sslVPNUser },
            series: [
              {
                name: 'No Data',
                type: 'bar',
                data: [{ name: "No Data", value: 0 }]
              }
            ]
          };
          this.sslVPNLoginOptions = { color: this.colorPalette3[2], legend: { data: this.sslVPNUser }, series: [{ data: this.sslVPNLoginHours }] }
        }
      });
    }
  }

  //siem Compliance
  getAlertNumbersChart() {
    let interval = this.selectedItem
    this.pcialerts = [];
    this.pcialertsCountData = [];
    if (this.pcialertCountInstance) {
      this.pcialertCountInstance.setOption(this.baseOptions2, true);
      this.pcialertCountInstance.setOption(this.themeOption);
    }

    const [start_time, end_time] = this.getStartEndTime();
    this.loading7 = true;

    this.userwebusageservice.getPCICountChart(this.selectedItem, start_time, end_time, this.selectedCustomer, this.selectedDevice, this.selectedUser).subscribe((data: SiemComplianceData[]) => {
      if (data.length != 0) {

        let tempData = {};
        data.forEach(result => {
          let date = result.date;
          this.pciDataTime.push(result.date);
          try {
            tempData[result.name].push([date, result.count, result.timestamp]);
          } catch {
            tempData[result.name] = [];
            tempData[result.name].push([date, result.count, result.timestamp]);
          }
        });
        let unipciDataTime = Array.from(new Set(this.pciDataTime))
        Object.keys(tempData).forEach(key => {
          this.pcialertEvolLegend.push(key);
          this.pcialertsCountData.push({ name: key, type: 'bar', stack: 'total', label: { show: false }, emphasis: { focus: 'series' }, showSymbol: false, data: tempData[key] });
        });
        this.pcialertNumbers = { color: this.colorPalette1, legend: { data: this.pcialertEvolLegend }, xAxis: { data: unipciDataTime }, series: this.pcialertsCountData };
      } else {
        this.pcialerts = [];
        this.pcialertsCountData = [];
        this.pcialerts.push("No Data");
        this.pcialertsCountData.push({ name: "No Data", value: 0 });
        this.pcialertNumbers = { color: this.colorPalette1, xAxis: { data: this.pcialerts }, series: [{ data: this.pcialertsCountData }] };
      }
      this.loading7 = false;
    });
  }

  getGDPRCountChart() {
    let interval = this.selectedItem
    this.gdpralerts = [];
    this.gdpralertsCountData = [];
    if (this.gdpralertCountInstance) {
      this.gdpralertCountInstance.setOption(this.baseOptions2, true);
      this.gdpralertCountInstance.setOption(this.themeOption);
    }
    const [start_time, end_time] = this.getStartEndTime();
    this.loading7 = true;
    this.userwebusageservice.getGDPRCountChart(this.selectedItem, start_time, end_time, this.selectedCustomer, this.selectedDevice, this.selectedUser).subscribe((data: SiemComplianceData[]) => {
      if (data.length != 0) {

        let tempData = {};
        data.forEach(result => {
          let date = result.gdpr_date;
          this.gdprDataTime.push(result.gdpr_date);
          try {
            tempData[result.gdpr_name].push([date, result.gdpr_count, result.timestamp]);
          } catch {
            tempData[result.gdpr_name] = [];
            tempData[result.gdpr_name].push([date, result.gdpr_count, result.timestamp]);
          }
        });
        let unigdprDataTime = Array.from(new Set(this.gdprDataTime))
        Object.keys(tempData).forEach(key => {
          this.gdpralertEvolLegend.push(key);
          this.gdpralertsCountData.push({ name: key, type: 'bar', stack: 'total', label: { show: false }, emphasis: { focus: 'series' }, showSymbol: false, data: tempData[key] });
        });
        this.gdpralertNumbers = { color: this.colorPalette2, xAxis: { data: unigdprDataTime }, series: this.gdpralertsCountData };
      } else {
        this.gdpralerts = [];
        this.gdpralertsCountData = [];
        this.gdpralerts.push("No Data");
        this.gdpralertsCountData.push({ name: "No Data", value: 0 });
        this.gdpralertNumbers = { color: this.colorPalette2, xAxis: { data: this.gdpralerts }, series: [{ data: this.gdpralertsCountData }] };
      }
      this.loading7 = false;
    });
  }

  getNISTCountChart() {
    let interval = this.selectedItem

    this.nistalerts = [];
    this.nistalertsCountData = [];
    if (this.nistalertCountInstance) {
      this.nistalertCountInstance.setOption(this.baseOptions2, true);
      this.nistalertCountInstance.setOption(this.themeOption);
    }
    const [start_time, end_time] = this.getStartEndTime();
    this.loading7 = true;
    this.userwebusageservice.getNISTCountChart(this.selectedItem, start_time, end_time, this.selectedCustomer, this.selectedDevice, this.selectedUser).subscribe((data: SiemComplianceData[]) => {
      if (data.length != 0) {

        let tempData = {};
        data.forEach(result => {
          let date = result.nist_date;
          this.nistDataTime.push(result.nist_date);
          try {
            tempData[result.nist_name].push([date, result.nist_count, result.timestamp]);
          } catch {
            tempData[result.nist_name] = [];
            tempData[result.nist_name].push([date, result.nist_count, result.timestamp]);
          }
        });
        console.log(this.nistDataTime);
        let uninistDataTime = Array.from(new Set(this.nistDataTime))
        Object.keys(tempData).forEach(key => {
          this.nistalertEvolLegend.push(key);
          this.nistalertsCountData.push({ name: key, type: 'bar', stack: 'total', label: { show: false }, emphasis: { focus: 'series' }, showSymbol: false, data: tempData[key] });
        });
        this.nistalertNumbers = { color: this.colorPalette3, xAxis: { data: uninistDataTime }, series: this.nistalertsCountData };
      } else {
        this.nistalerts = [];
        this.nistalertsCountData = [];
        this.nistalerts.push("No Data");
        this.nistalertsCountData.push({ name: "No Data", value: 0 });
        this.nistalertNumbers = { color: this.colorPalette3, xAxis: { data: this.nistalerts }, series: [{ data: this.nistalertsCountData }] };
      }
      this.loading7 = false;
    });
  }

  getHIPACountChart() {
    let interval = this.selectedItem
    this.hipaalerts = [];
    this.hipaalertsCountData = [];
    if (this.hipaalertCountInstance) {
      this.hipaalertCountInstance.setOption(this.baseOptions2, true);
      this.hipaalertCountInstance.setOption(this.themeOption);
    }
    const [start_time, end_time] = this.getStartEndTime();
    this.loading7 = true;
    this.userwebusageservice.getHIPAACountChart(this.selectedItem, start_time, end_time, this.selectedCustomer, this.selectedDevice, this.selectedUser).subscribe((data: SiemComplianceData[]) => {
      if (data.length != 0) {

        let tempData = {};
        data.forEach(result => {
          let date = result.hipa_date;
          this.hipaDataTime.push(result.hipa_date);
          try {
            tempData[result.hipa_name].push([date, result.hipa_count, result.timestamp]);
          } catch {
            tempData[result.hipa_name] = [];
            tempData[result.hipa_name].push([date, result.hipa_count, result.timestamp]);
          }
        });
        console.log(this.hipaDataTime);
        let unihipaDataTime = Array.from(new Set(this.hipaDataTime))
        Object.keys(tempData).forEach(key => {
          this.hipaalertEvolLegend.push(key);
          this.hipaalertsCountData.push({ name: key, type: 'bar', stack: 'total', label: { show: false }, emphasis: { focus: 'series' }, showSymbol: false, data: tempData[key] });
        });
        this.hipaalertNumbers = { color: this.colorPalette4, xAxis: { data: unihipaDataTime }, series: this.hipaalertsCountData };
      } else {
        this.hipaalerts = [];
        this.hipaalertsCountData = [];
        this.hipaalerts.push("No Data");
        this.hipaalertsCountData.push({ name: "No Data", value: 0 });
        this.hipaalertNumbers = { color: this.colorPalette4, xAxis: { data: this.hipaalerts }, series: [{ data: this.hipaalertsCountData }] };
      }
      this.loading7 = false;
    });
  }

  getTSCCountChart() {
    let interval = this.selectedItem
    this.tscalerts = [];
    this.tscalertsCountData = [];
    if (this.tscalertCountInstance) {
      this.tscalertCountInstance.setOption(this.baseOptions2, true);
      this.tscalertCountInstance.setOption(this.themeOption);
    }
    const [start_time, end_time] = this.getStartEndTime();
    this.loading7 = true;
    this.userwebusageservice.getTSCCountChart(this.selectedItem, start_time, end_time, this.selectedCustomer, this.selectedDevice, this.selectedUser).subscribe((data: SiemComplianceData[]) => {
      if (data.length != 0) {

        let tempData = {};
        data.forEach(result => {
          let date = result.tsc_date;
          this.tscDataTime.push(result.tsc_date);
          try {
            tempData[result.tsc_name].push([date, result.tsc_count, result.timestamp]);
          } catch {
            tempData[result.tsc_name] = [];
            tempData[result.tsc_name].push([date, result.tsc_count, result.timestamp]);
          }
        });
        let unitscDataTime = Array.from(new Set(this.tscDataTime))
        Object.keys(tempData).forEach(key => {
          this.tscalertEvolLegend.push(key);
          this.tscalertsCountData.push({ name: key, type: 'bar', stack: 'total', label: { show: false }, emphasis: { focus: 'series' }, showSymbol: false, data: tempData[key] });
        });
        this.tscalertNumbers = { color: this.colorPalette5, xAxis: { data: unitscDataTime }, series: this.tscalertsCountData };
      } else {
        this.tscalerts = [];
        this.tscalertsCountData = [];
        this.tscalerts.push("No Data");
        this.tscalertsCountData.push({ name: "No Data", value: 0 });
        this.tscalertNumbers = { color: this.colorPalette5, xAxis: { data: this.tscalerts }, series: [{ data: this.tscalertsCountData }] };
      }
      this.loading7 = false;
    });
  }

  getGPGCountChart() {
    let interval = this.selectedItem
    this.gpgalerts = [];
    this.gpgalertsCountData = [];
    if (this.gpgalertCountInstance) {
      this.gpgalertCountInstance.setOption(this.baseOptions2, true);
      this.gpgalertCountInstance.setOption(this.themeOption);
    }
    const [start_time, end_time] = this.getStartEndTime();
    this.loading7 = true;
    this.userwebusageservice.getGPGCountChart(this.selectedItem, start_time, end_time, this.selectedCustomer, this.selectedDevice, this.selectedUser).subscribe((data: SiemComplianceData[]) => {
      if (data.length != 0) {

        let tempData = {};
        data.forEach(result => {
          let date = result.gpg_date;
          this.gpgDataTime.push(result.gpg_date);
          try {
            tempData[result.gpg_name].push([date, result.gpg_count, result.timestamp]);
          } catch {
            tempData[result.gpg_name] = [];
            tempData[result.gpg_name].push([date, result.gpg_count, result.timestamp]);
          }
        });
        let unigpgDataTime = Array.from(new Set(this.gpgDataTime))
        Object.keys(tempData).forEach(key => {
          this.gpgalertEvolLegend.push(key);
          this.gpgalertsCountData.push({ name: key, type: 'bar', stack: 'total', label: { show: false }, emphasis: { focus: 'series' }, showSymbol: false, data: tempData[key] });
        });
        this.gpgalertNumbers = { color: this.colorPalette6, xAxis: { data: unigpgDataTime }, series: this.gpgalertsCountData };
      } else {
        this.gpgalerts = [];
        this.gpgalertsCountData = [];
        this.gpgalerts.push("No Data");
        this.gpgalertsCountData.push({ name: "No Data", value: 0 });
        this.gpgalertNumbers = { color: this.colorPalette6, xAxis: { data: this.gpgalerts }, series: [{ data: this.gpgalertsCountData }] };
      }
      this.loading7 = false;
    });
  }

  getNISTAlertCountDetails(event) {
    const timestamp = event.data[2];
    this.userwebusageservice.getNISTAlertDetailsChart(timestamp, this.selectedCustomer, this.selectedDevice, this.selectedUser).subscribe((data: SiemComplianceAlertData[]) => {
      console.log(data, 'data');
      const activeModal = this.modalService.open(SiemComplianceAlertDetailsComponent, { size: 'xl', backdrop: 'static' });
      const initials = {
        "name": 'nist_name',
        "header": "NIST",
        "device": this.deviceName,
        "interval": timestamp,
        "customer": this.customerName
      }
      activeModal.componentInstance.initials = initials;
      activeModal.componentInstance.alertDetails = data;

    });
  }

  getHIPAAlertCountDetails(event) {
    const timestamp = event.data[2];
    this.userwebusageservice.getHIPAAlertDetailsChart(timestamp, this.selectedCustomer, this.selectedDevice, this.selectedUser).subscribe((data: SiemComplianceAlertData[]) => {
      console.log(data, 'data');
      const activeModal = this.modalService.open(SiemComplianceAlertDetailsComponent, { size: 'xl', backdrop: 'static' });
      const initials = {
        "name": 'hipa_name',
        "header": "HIPAA",
        "device": this.deviceName,
        "interval": timestamp,
        "customer": this.customerName
      }
      activeModal.componentInstance.initials = initials;
      activeModal.componentInstance.alertDetails = data;

    });
  }

  getGDPRAlertCountDetails(event) {
    const timestamp = event.data[2];
    this.userwebusageservice.getGDPRAlertDetailsChart(timestamp, this.selectedCustomer, this.selectedDevice, this.selectedUser).subscribe((data: SiemComplianceAlertData[]) => {
      console.log(data, 'data');
      const activeModal = this.modalService.open(SiemComplianceAlertDetailsComponent, { size: 'xl', backdrop: 'static' });
      const initials = {
        "name": 'gdpr_name',
        "header": "GDPR",
        "device": this.deviceName,
        "interval": timestamp,
        "customer": this.customerName
      }
      activeModal.componentInstance.initials = initials;
      activeModal.componentInstance.alertDetails = data;

    });
  }

  getPCIAlertCountDetails(event) {
    const timestamp = event.data[2];
    this.userwebusageservice.getPCIAlertDetailsChart(timestamp, this.selectedCustomer, this.selectedDevice, this.selectedUser).subscribe((data: SiemComplianceAlertData[]) => {
      console.log(data, 'data');
      const activeModal = this.modalService.open(SiemComplianceAlertDetailsComponent, { size: 'xl', backdrop: 'static' });
      const initials = {
        "name": 'pci_name',
        "header": "PCI",
        "device": this.deviceName,
        "interval": timestamp,
        "customer": this.customerName
      }
      activeModal.componentInstance.initials = initials;
      activeModal.componentInstance.alertDetails = data;

    });
  }

  getTSCAlertCountDetails(event) {
    const timestamp = event.data[2];
    this.userwebusageservice.getTSCAlertDetailsChart(timestamp, this.selectedCustomer, this.selectedDevice, this.selectedUser).subscribe((data: SiemComplianceAlertData[]) => {
      console.log(data, 'data');
      const activeModal = this.modalService.open(SiemComplianceAlertDetailsComponent, { size: 'xl', backdrop: 'static' });
      const initials = {
        "name": 'tsc_name',
        "header": "TSC",
        "device": this.deviceName,
        "interval": timestamp,
        "customer": this.customerName
      }
      activeModal.componentInstance.initials = initials;
      activeModal.componentInstance.alertDetails = data;

    });
  }

  getGPGAlertCountDetails(event) {
    const timestamp = event.data[2];
    this.userwebusageservice.getGPGAlertDetailsChart(timestamp, this.selectedCustomer, this.selectedDevice, this.selectedUser).subscribe((data: SiemComplianceAlertData[]) => {
      console.log(data, 'data');
      const activeModal = this.modalService.open(SiemComplianceAlertDetailsComponent, { size: 'xl', backdrop: 'static' });
      const initials = {
        "name": 'gpg_name',
        "header": "GPG",
        "device": this.deviceName,
        "interval": timestamp,
        "customer": this.customerName
      }
      activeModal.componentInstance.initials = initials;
      activeModal.componentInstance.alertDetails = data;

    });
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

  getTimePeriod() {
    this.analyticsService.getTimePeriod().subscribe((data) => {
      if (data) {
        if (data === 'last_month') {
          this.timeIntervals = timePeriods1;
          this.selectedItem = this.timeIntervals[0].value;

        } else if (data == 'last_3months') {
          this.timeIntervals = timePeriods2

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

  getStartEndTime() {
    if (this.selectedItem == 'custom') {
      return [
        this.start_Time_UTC_Conversion(this.user_start_time),
        this.end_Time_UTC_Conversion(this.user_end_time)
      ];
    }
    return ['', ''];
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

  updateSelectedTime(interval) {
    if (interval != 'custom') {
      this.selectedItem = interval;
      this.getData();
      this.getIDSalertsCount()
      this.getSSLVPNUsage()
      this.getDLPThreats()
      // this.getDDOSAttacks()
      this.getApplicationUsage()
      this.getWebFilterData();
      this.getSessionsData()
      this.getDNSFilterData();
      this.getThreatData();
      this.getIDSData();
      this.getDNSBlacklistIPS()
      this.getThreatMalware()
      this.getAlertData()

      this.getNISTCountChart();
      this.getHIPACountChart();
      this.getGDPRCountChart();
      this.getAlertNumbersChart();
      this.getTSCCountChart();
      this.getGPGCountChart();
    }
  }

  customizeUserApp() {
    if (this.user_start_time && this.user_end_time) {
      this.getData();
      this.getIDSalertsCount()
      this.getSSLVPNUsage()
      this.getDLPThreats()
      // this.getDDOSAttacks()
      this.getApplicationUsage()
      this.getWebFilterData();
      this.getSessionsData()
      this.getDNSFilterData();
      this.getThreatData();
      this.getIDSData();
      this.getDNSBlacklistIPS()
      this.getThreatMalware()
      this.getAlertData()

      this.getNISTCountChart();
      this.getHIPACountChart();
      this.getGDPRCountChart();
      this.getAlertNumbersChart();
      this.getTSCCountChart();
      this.getGPGCountChart();
    }
  }

  defaultNoData(userProp: string, userPropData: string, userPropOptions: string) {
    this[userProp] = ["No Data"];
    this[userPropData] = [{ name: "No Data", value: 0 }];
    this[userPropOptions] = { xAxis: { data: this[userProp] }, series: [{ data: this[userPropData] }] };
  }

  onIDSAlertsCountChartInit(e: any) {
    this.idsAlertsInstance = e
  }
  onAppUsageChartInit(e: any) {
    this.userOverallInstance = e;
  }
  onApplicationUsageChartInit(e: any) {
    this.appUsageInstance = e;
  }
  onDDOSChartInit(e: any) {
    this.mapInstance = e;
  }
  onDLPThreatsChartInit(e: any) {
    this.DLPThreatsInstance = e;
  }
  onWebUsageChartInit(e: any) {
    this.webfilterInstance = e;
  }
  onDNSUsageChartInit(e: any) {
    this.dnsfilterInstance = e;
  }
  onIDSUsageChartInit(e: any) {
    this.idsInstance = e;
  }
  onThreatUsageChartInit(e: any) {
    this.threatInstance = e;
  }
  onAlertEvolChartInit(e: any) {
    this.alertLevelInstance = e;
  }
  onSessionsChartInit(e: any) {
    this.sessionsInstance = e;
  }
  onDNSBlacklistIpChartInit(e: any) {
    this.DNSBlacklistIPInstance = e;
  }
  onThreatNameChartInit(e: any) {
    this.threatNameInstance = e;
  }
  onSSLVPNUsageChartInit(e: any) {
    this.sslVPNUsageInstance = e;
  }
  onSSLLoginChartInit(e: any) {
    this.sslVPNLoginInstance = e;
  }

  onPCIComplianceChartInit(e: any) {
    this.tscalertCountInstance = e;
  }
  onGDPRComplianceChartInit(e: any) {
    this.hipaalertCountInstance = e;
  }
  onNISTComplianceChartInit(e: any) {
    this.nistalertCountInstance = e;
  }
  onHIPAComplianceChartInit(e: any) {
    this.pcialertCountInstance = e;
  }
  onTSCComplianceChartInit(e: any) {
    this.gdpralertCountInstance = e;
  }
  onGPGComplianceChartInit(e: any) {
    this.gpgalertCountInstance = e;
  }

  reloadCurrentPage() {
    window.location.reload()
  }


  //export functions
  async printChart(ID: any, interval: any, report: any) {
    let name = this.deviceName
    let customer = this.customerName
    var today = new Date();
    let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
    let printContents, popupWin;
    let id = '#' + ID
    await html2canvas(document.querySelector(`${id}`)).then(canvas => {
      printContents = canvas.toDataURL("image/jpeg", 0.5)
      popupWin = window.open('', '_blank', 'top=0,left=0,height=100%,width=auto');
      popupWin.document.open();
      if (interval) {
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
      popupWin.document.close();
    });
  }

  async pdfChart(ID: any, interval: any, report: any) {
    let name = this.deviceName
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


  maximizeChart(chartId: string) {
    const { chartOptions, mergeOptions, themeOptions, header } = this.getChartOptions(chartId);
    console.log(chartOptions, mergeOptions);
    const activeModal = this.modalService.open(MaxScreenPopUpComponent, { backdrop: 'static', windowClass: 'myCustomModalClass' });
    activeModal.componentInstance.options = chartOptions;
    activeModal.componentInstance.mergeOptions = mergeOptions;
    activeModal.componentInstance.themeOptions = themeOptions;
    activeModal.componentInstance.header = header;
    activeModal.result.then(res => {
      if (res != false) {

      }
    })
  }

  getChartOptions(chartId: string): any {
    if (chartId === 'DLP-threat-categories') {
      return { chartOptions: this.baseOptions1, mergeOptions: this.DLPThreatsOptions, themeOptions: this.themeOption1, header: 'DLP Threat Categories' };
    } else if (chartId === 'DDOSAttacks') {
      return { chartOptions: this.baseOptions4, mergeOptions: this.mapOptions, themeOptions: this.themeOption3, header: 'DDOS Attacks' };
    } else if (chartId === 'userMonitoring') {
      return { chartOptions: this.overAlloption, mergeOptions: this.userOverallOption, themeOptions: this.themeOption, header: 'User Monitoring' };
    } else if (chartId === 'userwebaccess') {
      return { chartOptions: this.webfilterOption, mergeOptions: this.webfilterOptions, themeOptions: this.themeOption, header: 'User Web Access' };
    } else if (chartId === 'Siem-Alerts') {
      return { chartOptions: this.baseOptions1, mergeOptions: this.alertLevelOptions, themeOptions: this.themeOption1, header: 'SIEM Alerts' };
    } else if (chartId === 'Treat-Malware') {
      return { chartOptions: this.baseOptions1, mergeOptions: this.threatNameOptions, themeOptions: this.themeOption1, header: 'Threat Malware' };
    } else if (chartId === 'DNS-Blacklist-IPs') {
      return { chartOptions: this.baseOptions1, mergeOptions: this.DNSBlacklistIPOptions, themeOptions: this.themeOption1, header: 'DNS Blacklist IPs' };
    } else if (chartId === 'User-Intrusion') {
      return { chartOptions: this.idsOption, mergeOptions: this.idsOptions, themeOptions: this.themeOption, header: 'IDS Categories' };
    } else if (chartId === 'User-Threats') {
      return { chartOptions: this.threatOption, mergeOptions: this.threatOptions, themeOptions: this.themeOption, header: 'Threat Types' };
    } else if (chartId === 'DNS-Filter') {
      return { chartOptions: this.dnsfilterOption, mergeOptions: this.dnsfilterOptions, themeOptions: this.themeOption, header: 'DNS Filter' };
    } else if (chartId === 'User-Applications') {
      return { chartOptions: this.sessionsOption, mergeOptions: this.sessionsOptions, themeOptions: this.themeOption, header: 'User Applications' };
    } else if (chartId === 'application-usage') {
      return { chartOptions: this.appUsageOption, mergeOptions: this.appUsageOptions, themeOptions: this.themeOption, header: 'Application Usage' };
    } else if (chartId === 'GPG-Alerts') {
      return { chartOptions: this.baseOptions2, mergeOptions: this.gpgalertNumbers, themeOptions: this.themeOption, header: 'GPG Alerts' };
    } else if (chartId === 'TSC-Alerts') {
      return { chartOptions: this.baseOptions2, mergeOptions: this.tscalertNumbers, themeOptions: this.themeOption, header: 'TSC Alerts' };
    } else if (chartId === 'GDPR-Alerts') {
      return { chartOptions: this.baseOptions2, mergeOptions: this.gdpralertNumbers, themeOptions: this.themeOption, header: 'GDPR Alerts' };
    } else if (chartId === 'HIPA-Alerts') {
      return { chartOptions: this.baseOptions2, mergeOptions: this.hipaalertNumbers, themeOptions: this.themeOption, header: 'HIPAA Alerts' };
    } else if (chartId === 'PCI-Alerts') {
      return { chartOptions: this.baseOptions2, mergeOptions: this.pcialertNumbers, themeOptions: this.themeOption, header: 'PCI Alerts' };
    } else if (chartId === 'NIST-Alerts') {
      return { chartOptions: this.baseOptions2, mergeOptions: this.nistalertNumbers, themeOptions: this.themeOption, header: 'NIST Alerts' };
    }
    return {};
  }

  sendAlertType(data: string) {
    this.userwebusageservice.getUserConfigDetails(this.selectedDevice, this.selectedUserName)
      .subscribe({
        next: (userData) => {
          if (!userData || userData.length === 0) {
            this.toastrService.warning('User configuration not found', 'Warning', { duration: 3000 });
            return;
          }
          const { email, phone } = userData[0];

          this.userdetailsservice.getBlockedState(this.selectedDevice, this.selectedUser)
            .subscribe({
              next: (blockedData) => {
                console.log(blockedData, 'blockedData');
                const blockStatus = blockedData.length > 0 ? "True" : "False";

                // Construct email body
                let bodyData = `
                                <p><strong>User:</strong> ${this.selectedUserName + '(' + this.selectedUser + ')'}</p>
                                <p><strong>Block Status:</strong> ${blockStatus}</p>
                                <p><strong>Device:</strong> ${this.deviceName}</p>
                                <p><strong>Customer:</strong> ${this.customerName}</p>
                                <p><strong>URL Access:</strong> ${this.webfilterUsers || 'N/A'}</p>
                                <p><strong>Applications:</strong> ${this.applications || 'N/A'}</p>`;

                if (blockedData.length > 0) {
                  bodyData += `<hr><p><strong>Blocked URLs & Applications:</strong></p>`;
                  blockedData.forEach((element: any) => {
                    bodyData += `
                                        <p><strong>Blocked URL's:</strong> ${element.url || 'N/A'}</p>
                                        <p><strong>Blocked Applications:</strong> ${element.applications || 'N/A'}</p>
                                        <hr>`;
                  });
                }

                bodyData += `
                                <p>Thanks,<br>FatPipe Team</p>`;

                console.log(bodyData, 'bodyData');

                // Create observables
                const emailObservable = email ? this.licenseService.sendAgentEmail(
                  email,
                  'User Activity Alert',
                  bodyData,
                  this.selectedCustomer,
                  this.selectedDevice,
                  'Incident response triggered by user activity',
                  'user-usage-alerts'
                ) : null;

                const smsObservable = phone ? this.licenseService.sendAgentSMS(
                  phone,
                  bodyData,
                  this.selectedCustomer,
                  this.selectedDevice,
                  'Incident response triggered by user activity',
                  'user-usage-alerts'
                ) : null;

                // Handle different alert types
                const handleResponse = (type: string) => ({
                  next: (response: any) => {
                    if (response.message === `${type} sent successfully`) {
                      this.toastrService.success(`${type} Alert Sent Successfully`, 'Success', { duration: 3000 });
                    } else {
                      this.toastrService.danger(response.message, 'Error', { duration: 3000 });
                    }
                  },
                  error: () => {
                    this.toastrService.danger(`Failed to send ${type} Alert`, 'Error', { duration: 3000 });
                  }
                });

                switch (data.toLowerCase()) {
                  case 'email':
                    console.log(data, 'data');
                    if (!emailObservable) {
                      this.toastrService.warning('Email is not configured', 'Warning', { duration: 3000 });
                      return;
                    }
                    emailObservable.subscribe(handleResponse('Email'));
                    break;

                  case 'sms':
                    if (!smsObservable) {
                      this.toastrService.warning('Phone is not configured', 'Warning', { duration: 3000 });
                      return;
                    }
                    smsObservable.subscribe(handleResponse('SMS'));
                    break;

                  case 'both':
                    if (!email && !phone) {
                      this.toastrService.warning('Email and Phone are not configured', 'Warning', { duration: 3000 });
                      return;
                    }
                    if (emailObservable) {
                      emailObservable.subscribe(handleResponse('Email'));
                    }
                    if (smsObservable) {
                      smsObservable.subscribe(handleResponse('SMS'));
                    }
                    break;

                  default:
                    this.toastrService.warning('Invalid alert type specified', 'Warning', { duration: 3000 });
                }
              },
              error: (err) => {
                this.toastrService.danger('Failed to fetch blocked state', 'Error', { duration: 3000 });
                console.error('Blocked state error:', err);
              }
            });
        },
        error: (err) => {
          this.toastrService.danger('Failed to fetch user configuration', 'Error', { duration: 3000 });
          console.error('User config error:', err);
        }
      });
  }


  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }

}
