
import { Component, OnInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../analytics/analytics.service';
import { NbThemeService,NbToastrService } from '@nebular/theme';
import { LocalDataSource } from 'ng2-smart-table';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../analytics/deviceTimePeriods';
import { IPSTableStats } from './ipsTableStats';
import { IPSAttackStats} from './ipsAttackStats';
import { DatePipe } from '@angular/common';
import { LocalS } from 'app/auth/utils/Locstorage';

@Component({
  selector: 'ips',
  templateUrl: './ips.component.html',
  styleUrls: ['./ips.component.scss'],
  providers:[LocalS]
})
export class IPSComponent implements OnInit, OnDestroy {
  colorPalette = ['#37A2DA'];

  colorPalette2 = ['#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3'];
  colorPalette3 = ['#ff9f7f', '#e7bcf3', '#E062AE', '#E690D1', '##fb7293', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#92f2bc', '#FFDB5C'];

  timeIntervals = timePeriods;

  selectedItem = this.timeIntervals[0].value;
  selectedItem5 = this.timeIntervals[0].value;
  time:any;
  sub: any;
  themeSub: any;
   timeFormat:any
  hitsInstance: any;
  hitsOption: any;
  hitsCategories = [];
  hitsCategoriesTimeOnly = [];
  hitsData = [];

  hitsCategories1=[];
  hitsCategories2=[];
  hitsCategories3=[];
  hitsData1 = [];
  hitsData2 = [];
  hitsData3 = [];
  hitsData4 = [];
  hitsData5 = [];
  hitsData6 = [];
  hitsData7 = [];

  tableData = [];
  source: LocalDataSource;
  settings = {
    columns: {
      src_ip: {
        title: ' Source IP',
      },
      src_port: {
        title: 'Source Port',
      },
      dest_ip: {
        title: ' Dest IP',
      },
      dest_port: {
        title: 'Dest Port',
      },
      protocol: {
        title: 'Protocol',
      },
      country_name: {
        title: 'Country',
      },
      timestamp: {
        title: 'Timestamp',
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


  loading1 = false;
  loading5 = false;

  loadingOpts = {
    text: 'loading',
    color: this.colorPalette3[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };


  baseOptions3 = { //Sites bar chart
    color: this.colorPalette,
    tooltip: {
      trigger: 'axis',
      confine: true,
      formatter: function (params) {
        var date = new Date(params[0].value[0]);
        let month_value=date.getMonth() + 1;
        var day = [(month_value<10?'0':'')+month_value, (date.getDate()<10?'0':'')+date.getDate()];
        var time = [date.getHours(), (date.getMinutes() < 10 ? '0' : '') + date.getMinutes()]
        var result = day.join('/') + ", " + time.join(':') + '</br> Attacks : '+params[0].value[1];
        return result;
      },
      axisPointer: {
        type: 'shadow',
      },
    },
    legend: {
      show:false
    },
    toolbox: {
      left: "left",
      top: "bottom",
      itemSize: 12,
      feature: {
        mark: { show: true },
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
    dataZoom: [{ type: 'inside' }, { }],
    xAxis:[{
      name: "Time",
      nameLocation: "center",
      nameGap: 20,
    //  type: 'time',
    //  axisTick: false,
     // axisLine: false,
      data: this.hitsCategories,
      axisLabel: {
        formatter: (function(value){
          let label;
          let date1 = new Date(value);
          let month_value=date1.getMonth() + 1;
          var day = [(month_value<10?'0':'')+month_value, (date1.getDate()<10?'0':'')+date1.getDate()];
          var time = [(date1.getHours() < 10 ? '0' : '') + date1.getHours(), (date1.getMinutes() < 10 ? '0' : '') + date1.getMinutes()];
          label= day.join('/')+' ' + time.join(':');
          return label;
        })
      }
    }
  ],
    yAxis: [{
      type: 'value',
      name: "Hits",
      nameLocation: "center",
      nameGap: 20,
    //  axisTick:    false,

     // axisLine:false

    }],
    series: [{
      type: 'bar',
      //showBackground: true,
      barGap: 3,
      data: this.hitsData,
      animationDelay: function (idx) {
        return idx * 10;
      }
    }
  ]
  };

  options3 = this.baseOptions3;

  constructor(private toastrService: NbToastrService, private local:LocalS,private ipsService: AnalyticsService,private themeService: NbThemeService,public datepipe:DatePipe,private analyticsService:AnalyticsService) {
    this.source = new LocalDataSource();
  }

  ngOnInit() {
    this.getTimePeriod()
    this.timeFormat = LocalS.getCurrentTime();
    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.reloadCurrentPage()
      }
    })

    this.sub = this.ipsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.getCategoryHits();
        this.getTable(this.selectedItem5);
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
        setTimeout(() => { this.hitsInstance.setOption(this.themeOption); }, 500);
      }

    });
  }

  onHitsChartInit(e: any) {
    this.hitsInstance = e;
  }

  getTimePeriod(){
    this.analyticsService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
       this.selectedItem = this.timeIntervals[0].value;
       this.selectedItem5 = this.timeIntervals[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedItem = this.timeIntervals[0].value;
        this.selectedItem5 = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedItem = this.timeIntervals[0].value;
        this.selectedItem5 = this.timeIntervals[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.selectedItem = this.timeIntervals[0].value;
        this.selectedItem5 = this.timeIntervals[0].value;
       }
      }
    })
   }


  updateDisplayedData(data) {
    this.ipsService.currentDevice.next(data);
  }
  reloadCurrentPage(){
    window.location.reload()
  }
  getCategoryHits() {
    this.hitsCategories = [];
    this.hitsData = [];

    if (this.hitsInstance) {
      this.hitsInstance.setOption(this.baseOptions3, true);
      this.hitsInstance.setOption(this.themeOption);
    }

    this.loading1 = true;
    this.ipsService.getIPSAttackes(this.selectedItem).subscribe((data: IPSAttackStats[]) => {
      if (data.length > 0) {
      data.forEach(result => {
      let date3 = new Date(result.time).toISOString().replace('T', ' ').substring(0, 19);
      this.hitsCategories.push(date3);

      // this.hitsData.push({"name":date3,"value":result.attack_count});
       this.hitsData.push([date3,result.attack_count]);
       });

        this.hitsOption = { xAxis: { data: this.hitsCategories.reverse() },dataZoom: { start: 0, end: 100 }, series: [{ data: this.hitsData.reverse() }] };
      } else
      {
        this.hitsCategories.push("No Data");
        this.hitsData.push({ name: "No Data", value: 0 });
        this.hitsOption = {xAxis: { data: this.hitsCategories }, series: [{ data: this.hitsData}] };
      }
      this.loading1 = false;
    });
  }

  getTable(interval) {
    this.tableData = [];
    this.loading5 = true;
    this.ipsService.getAllIPSData(interval).subscribe((data: IPSTableStats[]) => {
      data.forEach(result => {
        let date = this.local.time_format(result.time,this.timeFormat)
        this.tableData.push({
          "src_ip": result.src_ip,
          "src_port": result.src_port,
          "dest_ip":result.dest_ip,
          "dest_port": result.dest_port,
          "protocol" :result.protocol=17?"UDP":"TCP",
          "country_name": result.country_name.toString().toUpperCase(),
          "timestamp": date,
        });
      });

      this.source.load(this.tableData);
      this.loading5 = false;
    });
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
