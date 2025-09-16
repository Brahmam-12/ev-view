import { Component, OnInit } from '@angular/core';
import { DashboardData } from '../custom-dashboard/custom-dashboard';
import { CustomDashboardService } from '../custom-dashboard/custom-dashboard.service';

@Component({
  selector: 'analytics',
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.scss']
})
export class AnalyticsComponent implements OnInit {
  dashboardConfig = [];
  dashboardData:DashboardData
  themeSub: any;
  monitoring_customise = []
  loading = false;

  constructor(private dashboardService: CustomDashboardService) { }

  ngOnInit() {
    this.getDashboardSettings();
  }

  getDashboardSettings() {
    this.loading = true;
      this.dashboardService.getDashboardConfig().subscribe((result:any) => {
        if(result.length){
        result.forEach(data => {
          let dashboardDetails ={"pages":data.settings.pages,"custom_value":data.settings.custom_value,"status":data.status,"id":data.id}
          this.dashboardConfig.push(dashboardDetails);
          if(dashboardDetails.pages == 'analytics'){
            if(dashboardDetails.status == false){
              this.monitoring_customise = dashboardDetails.custom_value
            }else{
              this.monitoring_customise = ['Device Info', 'ISP Uptime', 'Interface Status', 'Recent Alert Summary','Bandwidth Utilization - Upload', 'Bandwidth Utilization - Download', 'Interface Diagnostics','WAN Data Rate - Outbound(Upload)','WAN Data Rate - Inbound(Download)','MPSEC Status','Top Application Usage','Top Application Usage by Pattern','Top Conversations','Latency','Jitter','Packet Loss','CPU & Memory Utilization']
            }
          }
        });
      }else {
        this.monitoring_customise = ['Device Info', 'ISP Uptime', 'Interface Status', 'Recent Alert Summary','Bandwidth Utilization - Upload', 'Bandwidth Utilization - Download', 'Interface Diagnostics','WAN Data Rate - Outbound(Upload)','WAN Data Rate - Inbound(Download)','MPSEC Status','Top Application Usage','Top Application Usage by Pattern','Top Conversations','Latency','Jitter','Packet Loss','CPU & Memory Utilization']
      }
      });
  }

customise_page(div_name){
  let flag = false;
  for(let i =0;i<= this.monitoring_customise.length;i++){
    if(this.monitoring_customise[i] == div_name){
      flag = true;
    }
  }
  return flag;
}

}

