import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../analytics.service';
import { NbThemeService } from '@nebular/theme';
import { ConversationStats } from './conversationStats';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../deviceTimePeriods';

@Component({
  selector: 'top-conversations',
  templateUrl: './top-conversations.component.html',
  styleUrls: ['./top-conversations.component.scss']
})
export class TopConversationsComponent implements AfterViewInit, OnDestroy {
  timeIntervals = timePeriods;
  selectedItem = this.timeIntervals[0].value;
  conversations = [];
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
    this.conversations = [];
    this.loading = true;
    this.analyticsService.getTopConversations(interval,"","").subscribe((data: ConversationStats[]) => {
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

          this.conversations.push({
            local_ip: result.src_ip, local_port: result.src_port, remote_ip: result.dst_ip,
            remote_port: result.dst_port, application: result.application, usage: usage, username: result.ads_user
          });
        });
      } else {
        this.conversations = [{ local_ip: "No Data", local_port: "-", remote_ip: "-", remote_port: "-", application: "-", usage: "-" }];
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
