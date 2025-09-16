import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../analytics.service';
import { NbThemeService } from '@nebular/theme';
import { ispUptimeStats } from './ispUptimeStats';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../deviceTimePeriods';

@Component({
  selector: 'isp-uptime',
  templateUrl: './isp-uptime.component.html',
  styleUrls: ['./isp-uptime.component.scss']
})
export class IspUptimeComponent implements AfterViewInit, OnDestroy {
  timeIntervals = timePeriods;
  selectedItem = this.timeIntervals[0].value;
  ispEntries = [];
  loading = false;
  isDark = false;
  sub: any;
  themeSub: any;

  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService) { }

  ngAfterViewInit() {
    this.getTimePeriod()
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null)
        this.getData(this.selectedItem);
    });

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
  }

  
  getTimePeriod(){
    this.analyticsService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
       this.selectedItem = this.timeIntervals[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedItem = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedItem = this.timeIntervals[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.selectedItem = this.timeIntervals[0].value;
       }
      }
    })
   }

  getData(interval) {
    this.ispEntries = [];
    this.loading = true;
    this.analyticsService.getISPUptime(interval).subscribe((data: ispUptimeStats[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          if (Number(result.uptime) > 0) {
            let total = Number(result.uptime) + Number(result.downtime);
            let percent = (Number(result.uptime) / total) * 100;
            let status = 'success';
            if (percent <= 40) {
              status = 'danger';
            } else if (percent <= 80) {
              status = 'warning';
            }

            this.ispEntries.push({ name: result.isp_name, uptime: percent, status: status });
          } else { // resolves 0 uptime resulting in divide by 0 error
            this.ispEntries.push({ name: result.isp_name, uptime: 0, status: 'danger' });
          }
        });
      } else {
        this.ispEntries = [{ name: "No Data", uptime: 0, status: "danger" }];
      }

      this.loading = false;
    });
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
