import { Component, OnInit, OnDestroy } from '@angular/core';
import { NbThemeService } from '@nebular/theme';
import { LocalDataSource } from 'ng2-smart-table';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../analytics/deviceTimePeriods';
import { LoginStatsData } from './loginstatsData';
import { AnalyticsService } from '../analytics/analytics.service';
import { DatePipe } from '@angular/common';
import { LocalS } from 'app/auth/utils/Locstorage';

@Component({
  selector: 'login-stats',
  templateUrl: './login-stats.component.html',
  styleUrls: ['./login-stats.component.scss'],
  providers:[LocalS]
})
export class LoginStatsComponent implements OnInit, OnDestroy {
  colorPalette = ['#37A2DA'];

  timeIntervals = timePeriods;
  selectedItem5 = this.timeIntervals[0].value;
  timeFormat:any
  sub: any;
  time:any;
  themeSub: any;
  selectedDevice=""
  tableData = [];
  source: LocalDataSource;
  settings = {
    columns: {
      device: {
        title: 'Device',
      },
      time: {
        title: 'Time',
      },
      username: {
        title: 'Username',
      },
      ip_address: {
        title: 'IP Address',
      },
      login_success: {
        title: 'Login Success',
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

  isDark = false;
  loading5 = false;

  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  constructor(private analyticsService:AnalyticsService , private local:LocalS,private themeService: NbThemeService,public datepipe: DatePipe) {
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
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.selectedDevice = value;
        this.getTable(this.selectedItem5);
      }
    });

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.loadingOpts.textColor = '#fff';
        this.loadingOpts.maskColor = 'rgba(0, 0, 0, 0.5)';
        this.isDark = true;
      } else {
        this.loadingOpts.textColor = '#000';
        this.loadingOpts.maskColor = 'rgba(255, 255, 255, 0.8)';
        this.isDark = false;
      }
    });
  }

  reloadCurrentPage(){
    window.location.reload()
  }

  getTimePeriod(){
    this.analyticsService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
       this.selectedItem5 = this.timeIntervals[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedItem5 = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedItem5 = this.timeIntervals[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.selectedItem5 = this.timeIntervals[0].value;
       }
      }
    })
   }


  getTable(interval) {
    this.tableData = [];
    this.loading5 = true;
    this.analyticsService.getAllLoginStatsData(interval).subscribe((data: LoginStatsData[]) => {
      data.forEach(result => {
        let date = this.local.time_format(result.time,this.timeFormat)
        this.tableData.push({
          "device":result.device_name,
          "time": date,
          "login_success":result.login_success?"Yes":"No",
          "username":result.username,
          "ip_address":result.ip_address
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
