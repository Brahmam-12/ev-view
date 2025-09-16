import { Component, Input, OnInit } from '@angular/core';
import { LocalDataSource } from 'ng2-smart-table';
import { LiveMonitoringService } from '../live-monitoring.service';
import { NbThemeService } from '@nebular/theme';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import { AnalyticsService } from 'app/pages/analytics/analytics.service';

@Component({
  selector: 'navpop',
  templateUrl: './navpop.component.html',
  styleUrls: ['./navpop.component.scss']
})
export class NavpopComponent implements OnInit {
  @Input() public deviceID: String;
  @Input() public customerID: String;

  loading = false;
  themeSub: any;
  isDark: boolean;  
  source: LocalDataSource;
  constructor(private siemalertservice: LiveMonitoringService,private themeService:NbThemeService,private activeModal: NgbActiveModal, private router:Router, private analyticsService:AnalyticsService) { 
   }
  ngOnInit(): void {
    //this.getAlerts()
    console.log(this.deviceID)
    console.log(this.customerID)
    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
  }

  cancel() {
    this.activeModal.close(false);
  }
  
  gotosec(deviceID,customerID){
    //this.analyticsService.currentDevice.next(deviceID);

    console.log("customerid "+customerID);
    this.router.navigate(["/pages/ev3-dashboard"], {queryParams:{deviceID:deviceID,customerID:customerID}});
    this.cancel();
  }
  getDeviceInfo(deviceID) {
    this.analyticsService.currentDevice.next(deviceID);
    this.router.navigate(["/pages/analytics"]);
    this.cancel();
  }

  ngOnDestroy() {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
