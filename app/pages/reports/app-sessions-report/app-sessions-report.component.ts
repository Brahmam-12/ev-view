import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { ReportsService } from '../reports.service';
import { NbThemeService } from '@nebular/theme';
import { ConversationStats } from './conversationStats';

@Component({
  selector: 'app-sessions-report',
  templateUrl: './app-sessions-report.component.html',
  styleUrls: ['./app-sessions-report.component.scss']
})
export class AppSessionsReportComponent implements AfterViewInit, OnDestroy {
  sessions = [];
  loading = false;
  isDark = false;
  themeSub: any;
  sub:any;

  constructor(private reportsService: ReportsService, private themeService: NbThemeService) { }

  ngAfterViewInit() {
   this.sub = this.reportsService.currentDevice.subscribe((value: string) => {
      this.getData();
    });

        this.sub = this.reportsService.option.subscribe((value: string) => {
      this.getData();
    });

     this.sub = this.reportsService.period.subscribe((value: string) => {
      this.getData();
    });

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
  }

  getData() {
    this.sessions = [];
    this.loading = true;
    this.reportsService.getAppSessionsDetailsStats().subscribe((data: ConversationStats[]) => {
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

          this.sessions.push({
            device_name: result.device_name, local_ip: result.src_ip, local_port: result.src_port, remote_ip: result.dst_ip,
            remote_port: result.dst_port, application: result.application, pattern_name: result.pattern_name, usage: usage
          });
        });
      } else {
        this.sessions = [{ device_name: "No Data", local_ip: "-", local_port: "-", remote_ip: "-", remote_port: "-", application: "-", pattern_name: "-", usage: "-" }];
      }
      this.loading = false;
    });
  }

  ngOnDestroy() {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
