import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../analytics.service';
import { NbThemeService } from '@nebular/theme';
import { IfaceDiagStats } from './ifaceDiagStats';

@Component({
  selector: 'interface-diagnostics',
  templateUrl: './interface-diagnostics.component.html',
  styleUrls: ['./interface-diagnostics.component.scss']
})
export class InterfaceDiagnosticsComponent implements AfterViewInit, OnDestroy {
  ifaceDiagData = [];
  sub: any;
  themeSub: any;
  loading = false;
  isDark = false;

  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService) { }

  ngAfterViewInit() {
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null)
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
    this.ifaceDiagData = [];
    this.loading = true;
    this.analyticsService.getIfaceDiagStats("5 minutes").subscribe((data: IfaceDiagStats[]) => {
      if (data.length != 0) {
        let tempData = {};
        data.forEach(result => {
          if (result.name != "LAN1") {
            if (result.info_type == 0) {
              let percent = Number(result.up_percent)
              let status = 'success';
              if (percent <= 40) {
                status = 'danger';
              } else if (percent <= 80) {
                status = 'warning';
              }

              let uptimestr, days, hrs, mins, daystr, hrstr, minstr;
              days = Math.floor(Number(result.uptime_in_sec) / 86400);
              hrs = Math.floor((Number(result.uptime_in_sec) % 86400) / 3600);
              mins = Math.floor(((Number(result.uptime_in_sec) % 86400) % 3600) / 60);
              if (days > 1) daystr = "Days"; else daystr = "Day";
              if (hrs > 1) hrstr = "Hours"; else hrstr = "Hour";
              if (mins > 1) minstr = "Minutes"; else minstr = "Minute";
              uptimestr = days + " " + daystr + " " + hrs + " " + hrstr + " " + mins + " " + minstr;

              let downtimestr;
              days = Math.floor(Number(result.downtime_in_sec) / 86400);
              hrs = Math.floor((Number(result.downtime_in_sec) % 86400) / 3600);
              mins = Math.floor(((Number(result.downtime_in_sec) % 86400) % 3600) / 60);
              if (days > 1) daystr = "Days"; else daystr = "Day";
              if (hrs > 1) hrstr = "Hours"; else hrstr = "Hour";
              if (mins > 1) minstr = "Minutes"; else minstr = "Minute";
              downtimestr = days + " " + daystr + " " + hrs + " " + hrstr + " " + mins + " " + minstr;

              tempData[result.name] = {
                name: result.name, up_percent: percent, status: status, uptime: uptimestr, downtime: downtimestr,
                rx_packet_count: result.packet_count, rx_err_count: result.err_count, rx_drop_count: result.drop_count
              };
            } else {
              tempData[result.name].tx_packet_count = result.packet_count;
              tempData[result.name].tx_err_count = result.err_count;
              tempData[result.name].tx_drop_count = result.drop_count;
            }
          }

        });

        Object.keys(tempData).forEach(key => {
          this.ifaceDiagData.push(tempData[key]);
        });
      } else {
        this.ifaceDiagData = [{
          name: "No Data", up_percent: 0, status: "danger", uptime: "-", downtime: "-", rx_packet_count: "-",
          rx_err_count: "-", rx_drop_count: "-", tx_packet_count: "-", tx_err_count: "-", tx_drop_count: "-"
        }];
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
