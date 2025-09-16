import { Component, OnInit, OnDestroy} from '@angular/core';
import { Observable, interval } from 'rxjs';
import { AnalyticsService } from '../../analytics/analytics.service';
import { NbThemeService,NbToastrService } from '@nebular/theme';
import { LocalDataSource } from 'ng2-smart-table';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../../analytics/deviceTimePeriods';
import { DDOSTableStats } from './ddosTableStats';
import { DDOSHitsStats } from './ddosHitsStats';
// import { DeviceInfo } from '../../devices/deviceInfo';
import { Router,ActivatedRoute } from '@angular/router';
import { DDOSMapStats } from '../map/ddosMapStats';
import { DatePipe } from '@angular/common';
import { LocalS } from 'app/auth/utils/Locstorage';


@Component({
  selector: 'ddos-ip-hits',
  templateUrl: './ddos-ip-hits.component.html',
  styleUrls: ['./ddos-ip-hits.component.scss'],
  providers:[LocalS]
})
export class DDOSIPHitsComponent implements OnInit, OnDestroy {
  colorPalette = ['#37A2DA'];
  colorPalette2 = ['#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3'];
  colorPalette3 = ['#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#92f2bc', '#FFDB5C'];

  timeIntervals = timePeriods;

  selectedItem3 = this.timeIntervals[0].value;
  selectedItem4 = this.timeIntervals[0].value;
  selectedItem5 = this.timeIntervals[0].value;
  selectedItem6 = this.timeIntervals[0].value;

  // devices: Observable<DeviceInfo[]>;
  selectedDevice = null;

  sub: any;
  themeSub: any;
   timeFormat:any
  hitsInstance: any;
  hitsOption: any;
  hitsCategories = [];
  hitsData = [];
  time:any;
  hitsCountryInstance: any;
  hitsCountryOption: any;
  hitsCountryCategories = [];
  hitsCountryData = [];

  tableData1 = [];
  source1: LocalDataSource;
  settings1 = {
    columns: {
      rule_name: {
        title: 'Rule Name',
      },
      source_ip: {
        title: 'Source IP',
      },
      dest_port: {
        title: 'Dest Port',
      },
      hit_count: {
        title: 'Hit Count',
      },
      country_name: {
        title: 'Country',
      },
    },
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

  tableData = [];
  source: LocalDataSource;
  settings = {
    columns: {
      rule_name: {
        title: 'Rule Name',
         filter: true
      },
      source_ip: {
        title: 'Source IP',
        filter: true
      },
      dest_port: {
        title: 'Dest Port',
        filter: true
      },
      hit_count: {
        title: 'Hit Count',
        filter: true
      },
      country_name: {
        title: 'Country',
        filter: true
      },
      timestamp: {
        title: 'Timestamp',
        filter: true
      },
    },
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

  themeOption: any;
  themeOption2: any;
  isDark = false;
  debug =false;
  country_name="";

  loading3 = false;
  loading4 = false;
  loading5 = false;
  loading6 = false;

  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  baseOptions3 = { //Sites bar chart
    color: this.colorPalette,
    tooltip: {
      trigger: 'axis',
     /* formatter: function (params) {
      //  var result = params[0].value[0];
      var result="";
        params.forEach(function (item) {
          result += item.name +"Hits:" + item.value+ "</br>";
        });
        return result;
      }, */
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
      feature: {
        saveAsImage: {
          name: "download",
          title: "Save as Image",
          pixelRatio: 2
        },
      },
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
      name: "Hits",
      nameLocation: "center",
      nameGap: 20,
    },
    yAxis: {
      data: this.hitsData,
    },
    series: [{
      name: 'Hits',
      type: 'bar',
      data: this.hitsData,
      animationDelay: function (idx) {
        return idx * 10;
      }
    }]
  };

  options3 = this.baseOptions3;

  baseOptions2 = { //Sites bar chart
    color: this.colorPalette,
    tooltip: {
      trigger: 'axis',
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
      feature: {
        saveAsImage: {
          name: "download",
          title: "Save as Image",
          pixelRatio: 2
        },
      },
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
      name: "Hits",
      nameLocation: "center",
      nameGap: 20,
    },
    yAxis: {
      data: this.hitsCountryData,
    },
    series: [{
      name: 'Hits',
      type: 'bar',
      data: this.hitsCountryData,
      animationDelay: function (idx) {
        return idx * 10;
      }
    }]
  };

  options2 = this.baseOptions2;

  constructor(private toastrService: NbToastrService,private local:LocalS,private  route:ActivatedRoute,private ddosService: AnalyticsService,public datepipe:DatePipe,private themeService: NbThemeService,public router: Router) {
    this.source = new LocalDataSource();
    this.source1 = new LocalDataSource();
  }

  ngOnInit() {
    this.getTimePeriod()
    this.timeFormat = LocalS.getCurrentTime();
    this.time = this.ddosService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.reloadCurrentPage()
      }
    })
    this.route.queryParams
      .subscribe(params => {
        if (params.hasOwnProperty('debug')) {
          this.debug = params.debug;
        }
        if (params.hasOwnProperty('device_id')) {
          this.selectedDevice=params.device_id;
        }
        if (params.hasOwnProperty('country_name')) {
          this.country_name=params.country_name;
        }
        if (params.hasOwnProperty('selectedItemInterval')) {
          this.selectedItem5=params.selectedItemInterval;
        }
      }
    );

   if(this.debug)
    {
    this.scrollToAnchor('country_block', 100)
    this.updateDisplayedData(this.selectedDevice);
    }

    this.sub = this.ddosService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.selectedDevice = value;
        this.getCategoryHits();
        this.getCategoryHitsByCountry();
        this.getTable(this.selectedItem5);
      if(this.debug)
        {
         if(this.country_name!='') {
            this.onSearch(this.country_name);
        }
      }
        this.getTable1();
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

      this.themeOption = { //bar and line chart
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

      this.themeOption2 = { // pie chart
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

      if (typeof this.hitsInstance != 'undefined') {
        this.hitsInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.hitsInstance.setOption(this.themeOption); }, 1000);
      }

      if (typeof this.hitsCountryInstance != 'undefined') {
        this.hitsCountryInstance.setOption(this.themeOption2);
      } else {
        setTimeout(() => { this.hitsCountryInstance.setOption(this.themeOption); }, 1000);
      }
    });
  }

  public scrollToAnchor(location: string, wait: number): void {
    const element = document.querySelector('#' + location)
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({behavior: 'smooth', block: 'start', inline: 'nearest'})
      }, wait)
    }
  }

  reloadCurrentPage(){
    window.location.reload()
  }
  onHitsChartInit(e: any) {
    this.hitsInstance = e;
  }

  onHitsCountryChartInit(e: any) {
    this.hitsCountryInstance = e;
  }

  updateDisplayedData(data) {
    this.ddosService.currentDevice.next(data);
  }

  getTimePeriod(){
    this.ddosService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
       this.selectedItem3 = this.timeIntervals[0].value;
       this.selectedItem4 = this.timeIntervals[0].value;
       this.selectedItem5 = this.timeIntervals[0].value;
       this.selectedItem6 = this.timeIntervals[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedItem3 = this.timeIntervals[0].value;
        this.selectedItem4 = this.timeIntervals[0].value;
        this.selectedItem5 = this.timeIntervals[0].value;
        this.selectedItem6 = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedItem3 = this.timeIntervals[0].value;
       this.selectedItem4 = this.timeIntervals[0].value;
       this.selectedItem5 = this.timeIntervals[0].value;
       this.selectedItem6 = this.timeIntervals[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.selectedItem3 = this.timeIntervals[0].value;
       this.selectedItem4 = this.timeIntervals[0].value;
       this.selectedItem5 = this.timeIntervals[0].value;
       this.selectedItem6 = this.timeIntervals[0].value;
       }
      }
    })
   }
  getCategoryHits() {
    this.hitsCategories = [];
    this.hitsData = [];
    if (this.hitsInstance) {
      this.hitsInstance.setOption(this.baseOptions3, true);
      this.hitsInstance.setOption(this.themeOption);
    }
    this.loading4 = true;
    this.ddosService.getDDOSHits(this.selectedItem4).subscribe((data: DDOSHitsStats[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          this.hitsCategories.push(result.source_ip);
          //let val="source ip"+result.source_ip+" port:22"
          //this.hitsData.push({ name: "Source IP:"+result.source_ip +"</br>"+ "Dest Port:"+result.dest_port+"</br>"  , value: Number(result.hit_count) });
          this.hitsData.push({ name:result.source_ip , value: Number(result.hit_count) });

        });
        this.hitsOption = { yAxis: { data: this.hitsCategories.reverse() }, series: [{ data: this.hitsData.reverse() }] };
      } else {
        this.hitsCategories.push("No Data");
        this.hitsData.push({ name: "No Data", value: 0 });
        this.hitsOption = { yAxis: { data: this.hitsCategories }, series: [{ data: this.hitsData }] };
      }
      this.loading4 = false;
    });
  }

  getCategoryHitsByCountry() {
    this.hitsCountryCategories = [];
    this.hitsCountryData = [];
    if (this.hitsCountryInstance) {
      this.hitsCountryInstance.setOption(this.baseOptions3, true);
      this.hitsCountryInstance.setOption(this.themeOption);
    }
    this.loading3 = true;
    this.ddosService.getDDOSMapDeviceInfo(this.selectedItem3).subscribe((data:DDOSMapStats[]) => {
        if (data.length > 0) {
          data.forEach(result => {
            this.hitsCountryCategories.push(result.country_name);
            this.hitsCountryData.push({ name: result.country_name, value: Number(result.hit_count) });
          });
          this.hitsCountryOption = { yAxis: { data: this.hitsCountryCategories.reverse() }, series: [{ data: this.hitsCountryData.reverse() }] };
        } else {
          this.hitsCountryCategories.push("No Data");
          this.hitsCountryData.push({ name: "No Data", value: 0 });
          this.hitsCountryOption = { yAxis: { data: this.hitsCountryCategories }, series: [{ data: this.hitsCountryData }] };
        }
      this.loading3 = false;
    });

  }

  getTable1() {
    this.tableData1 = [];
    this.loading6 = true;
    this.ddosService.getDDOSTop10MapDeviceInfo(this.selectedItem6).subscribe((data: DDOSTableStats[]) => {
      data.forEach(result => {
        this.tableData1.push({
          "rule_name": result.rule_name,
          "source_ip": result.source_ip,
          "dest_port": result.dest_port,
          "hit_count": result.hit_count,
          "country_name":result.country_name.toString(),
        });
      });
      this.source1.load(this.tableData1);
      this.loading6 = false;
    });
  }

  getTable(interval) {
    this.tableData = [];
    this.loading5 = true;
    this.ddosService.getAllDDOSData(interval).subscribe((data: DDOSTableStats[]) => {
      data.forEach(result => {
        var time =  this.local.time_format(result.time,this.timeFormat)
        this.tableData.push({
          "rule_name": result.rule_name,
          "source_ip": result.source_ip,
          "dest_port": result.dest_port,
          "hit_count": result.hit_count,
          "country_name":result.country_name.toString().toUpperCase(),
          "timestamp": time
        });
      });
      this.source.load(this.tableData);
      this.loading5 = false;
    });
  }

  onSearch(query: string = '') {
    if(query!='') {

    this.source.setFilter([
      {
        field: 'country_name',
        search: query
      }
    ], false);
    }
  else {
    this.source.setFilter([
      {
        field: 'country_name',
        search: ''
      }
    ], false);

    this.country_name='';
  }
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
