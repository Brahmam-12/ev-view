import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { interval } from 'rxjs';
import { NbThemeService } from '@nebular/theme';
import { AnalyticsService } from '../analytics.service';
import { DeviceInfo } from '../../devices/deviceInfo';
import { SystemUptime } from './systemUptime';
import { ReportTime } from './reportTime';
import { DeviceStatus } from './deviceStatus';
import { LocalS } from 'app/auth/utils/Locstorage';

@Component({
  selector: 'device-info',
  templateUrl: './device-info.component.html',
  styleUrls: ['./device-info.component.scss'],
  providers:[LocalS]
})
export class DeviceInfoComponent implements AfterViewInit, OnDestroy {
  deviceIdIcon = "assets/images/device_id.png";

  device = {
    zone_name: "", zone_description: "", device_name: "", device_id: "", device_description: "", city: "",
    state: "", country: "", zip_code: "", license_info: "",
  };
  up = false;
  down = false;
  disabled = false;
  lastRepTime = "";
  sysUptime = "";
  details = []
  failover = "";
  standby_status = false;
  primary_device_id = "";
  standby_device_id = "";
  isDark = false;
  loading = false;
  time:any;
  timeFormat:any
  sub: any;
  refresh: any;
  refresh2: any;
  themeSub: any;

  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService,private local:LocalS) { }

  ngAfterViewInit() {
    this.timeFormat = LocalS.getCurrentTime();
    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.timeFormat = value;
        this.getData();
        this.getStatus();
        this.getLastReportTime();
        this.getUptime();
       
      }
    })
    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });

    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.getData();
        this.getStatus();
        this.getLastReportTime();
        this.getUptime();
      }
    });

    this.refresh = interval(20000).subscribe(x => {
      this.getStatus();
      this.getLastReportTime();
    });

    this.refresh2 = interval(60000).subscribe(y => {
      this.getUptime();
    });
  }

  getStatus() {
    this.analyticsService.getDeviceStatus().subscribe((data: DeviceStatus[]) => {
      if (data[1]) {
        this.up = true;
        this.down = false;
        this.disabled = false;
        this.primary_device_id = data[1].primary_device_id;
        this.standby_device_id = data[1].standby_device_id;

        if (data[1].ha) {
          this.failover = "Yes";
        } else {
          this.failover = "No";
        }
        if (data[1].standby_status == "UP") {
          this.standby_status = true;
        } else {
          this.standby_status = false;
        }

      } else {
        if (data[0].disabled_reason == '' || data[0].disabled_reason == null) {
          this.up = false;
          this.disabled = false;
          this.down = true;
          this.failover = "";
          this.standby_status = false;
          this.primary_device_id = "";
          this.standby_device_id = "";
        } else {
          this.disabled = true;
          this.up = false;
          this.down = false;
          this.failover = "";
          this.standby_status = false;
          this.primary_device_id = "";
          this.standby_device_id = "";
        }
      }
    });
  }

  getLastReportTime() {
    this.analyticsService.getLastReportTime().subscribe((data: ReportTime) => {
      if (data) {
        let date =this.local.time_format(data.time,this.timeFormat)
        this.lastRepTime = date
      } else {
        this.lastRepTime = "No Data";
      }
    });
  }

  getUptime() {
    this.analyticsService.getSysUptime().subscribe((data: SystemUptime[]) => {
      if (data.length > 0) {
        let uptimestr, days, hrs, mins, daystr, hrstr, minstr;
        days = Math.floor(Number(data[0].system_uptime) / 86400);
        hrs = Math.floor((Number(data[0].system_uptime) % 86400) / 3600);
        mins = Math.floor(((Number(data[0].system_uptime) % 86400) % 3600) / 60);
        if (days > 1) daystr = "Days"; else daystr = "Day";
        if (hrs > 1) hrstr = "Hours"; else hrstr = "Hour";
        if (mins > 1) minstr = "Minutes"; else minstr = "Minute";
        uptimestr = days + " " + daystr + " " + hrs + " " + hrstr + " " + mins + " " + minstr;

        this.sysUptime = uptimestr;
      } else {
        this.sysUptime = "No Data";
      }
    });
  }

  getData() {
    this.device = {
      zone_name: "", zone_description: "", device_name: "", device_id: "", device_description: "", city: "",
      state: "", country: "", zip_code: "", license_info: "",
    };

    this.analyticsService.getDeviceInfo().subscribe((data: DeviceInfo[]) => {
      this.loading = true;
      if (data.length > 0) {
        this.device = {
          zone_name: data[0].zone_name, zone_description: data[0].zone_description, device_name: data[0].device_name,
          device_id: data[0].device_id, device_description: data[0].device_description, city: data[0].city, state: data[0].state,
          country: data[0].country, zip_code: data[0].zip_code, license_info: data[0].license_info,
        };
      } else {
        this.device = {
          zone_name: "", zone_description: "", device_name: "", device_id: "", device_description: "", city: "",
          state: "", country: "", zip_code: "", license_info: "",
        };
      }

      this.loading = false;
    });
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.refresh != undefined)
      this.refresh.unsubscribe();
    if (this.refresh2 != undefined)
      this.refresh2.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
    // this.disabled = false;
    // this.up = false;
    // this.down = false;
  }
}
