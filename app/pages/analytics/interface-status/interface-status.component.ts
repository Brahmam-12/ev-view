import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../analytics.service';
import { NbThemeService } from '@nebular/theme';
import { IfaceStatus } from './ifaceStatus';

@Component({
  selector: 'interface-status',
  templateUrl: './interface-status.component.html',
  styleUrls: ['./interface-status.component.scss']
})
export class InterfaceStatusComponent implements AfterViewInit, OnDestroy {
  interfaces = [];
  loading = false;
  isDark = false;
  sub: any;
  themeSub: any;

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
    this.interfaces = [];
    this.loading = true;
    this.analyticsService.getInterfaceStatus("5 minutes").subscribe((data: IfaceStatus[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          let interface_label_name=(Number(result.wan_interface) - 1) >20?"VWAN" + (Number(result.wan_interface) - 21):"WAN" + (Number(result.wan_interface) - 1);           
          let wanInterface = interface_label_name;
          let isRouterUp = false;
          let isInternetUp = false;
          let isISPUp = false;
          let total = 0;

          if (result.router_up)
            isRouterUp = true;
          if (result.internet_up)
            isInternetUp = true;
          if (result.isp_up)
            isISPUp = true;

          total = Number(result.in_percent) + Number(result.out_percent);

          this.interfaces.push({ wan: wanInterface, ispName: result.isp_name, router: isRouterUp, internet: isInternetUp, isp: isISPUp, total: total });
        });
      } else {
        this.interfaces = [{ ispName: "No Data", wan: "-", router: false, internet: false, isp: false, total: "-" }];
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
