import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SiemStatsPagesComponent } from './siem-stats-pages.component';
import { SiemAlertDetailsComponent } from './siem-alerts/siem-alert-details/siem-alert-details.component';
import { SiemComplianceReportsComponent } from './siem-compliance-reports/siem-compliance-reports.component';
import { SiemAlertsComponent } from './siem-alerts/siem-alerts.component';



const routes: Routes = [{
  path: '',
  component: SiemStatsPagesComponent,
  children: [
    {
      path: 'Dashboard',
      component: SiemAlertsComponent,      
    },
    {
      path: 'Compliance',
      component: SiemComplianceReportsComponent,      
    },
   
  ],
}];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SiemStatsPagesRoutingModule { }
