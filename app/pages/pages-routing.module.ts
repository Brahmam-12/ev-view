import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { Role } from '../auth/models';
import { AuthGuard } from '../auth/guards';

import { PagesComponent } from './pages.component';
import { MapComponent } from './map/map.component';
import { DevicesComponent } from './devices/devices.component';
import { AnalyticsComponent } from './analytics/analytics.component';
import { AlertsComponent } from './alerts/alerts.component';
import { UsersComponent } from './users/users.component';
import { GlobalAlertsComponent } from './global-alerts/global-alerts.component';
import { LiveMonitoringComponent } from './live-monitoring/live-monitoring.component';
import { ReportsComponent } from './reports/reports.component';
import { IPSComponent } from './ips/ips.component';
import { ReportsConfigComponent } from './reports-config/reports-config.component';
import { LoginStatsComponent } from './login-stats/login-stats.component';
import { SmsConfigComponent } from './sms-config/sms-config.component';
import { UserBlockConfigComponent } from './user-block-config/user-block-config.component';
import { CustomDashboardComponent } from './custom-dashboard/custom-dashboard.component';
import { CertificateFileComponent } from './certificate-file/certificate-file.component';
import { EmailComponent } from './email/email.component';
import { IDSComponent } from './ids/ids.component';
import { SiemAlertConfigComponent } from './siem-alert-config/siem-alert-config.component';
import { Ev3DashboardComponent } from './ev3-dashboard/ev3-dashboard.component';
import { AgentDetailsComponent } from './agent-details/agent-details.component';
import { SiemAgentAlertsConfigComponent } from './siem-agent-alerts-config/siem-agent-alerts-config.component';
import { AgentBasedAlertConfigComponent } from './agent-based-alert-config/agent-based-alert-config.component';
import { SecurityAnalysisComponent } from './security-analysis/security-analysis.component';
import { SslVpnStatsComponent } from './ssl-vpn-stats/ssl-vpn-stats.component';
import { UserWebUsageComponent } from './user-web-usage/user-web-usage.component';
import { BlockedDataComponent } from './blocked-data/blocked-data.component';
import { UserConfigComponent } from './user-config/user-config.component';
import { ThreatOverviewDashboardComponent } from './threat-overview-dashboard/threat-overview-dashboard.component';
import { ComplianceConfigComponent } from './Compliance-config/Compliance-config.component';
import { ScanReportsComponent } from './scan-reports/scan-reports.component';
import { FileintegrityComponent } from './fileintegrity/fileintegrity.component';
import { SinglePageComponent } from './single-page-report/single-page.component';
import { DlpReportComponent } from './dlp-report/dlp-report.component';

const routes: Routes = [
  {
    path: '',
    component: PagesComponent,
    children: [
      {
        path: 'map',
        component: MapComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'devices',
        component: DevicesComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'analytics',
        component: AnalyticsComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'alerts',
        component: AlertsComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'users',
        component: UsersComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
	    {
        path: 'sms-config',
        component: SmsConfigComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'user-web-usage',
        component: UserWebUsageComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'blocked-data',
        component: BlockedDataComponent,        
        canActivate: [AuthGuard],        
        data: { roles: [Role.User, Role.Admin] },       
      },
      {
        path: 'dlp-report',
        component: DlpReportComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'user-config',
        component: UserConfigComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'threat-overview-dashboard',
        component: ThreatOverviewDashboardComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'ev3-dashboard',
        component: Ev3DashboardComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'fileintegrity',
        component: FileintegrityComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'siem-alert-config',
        component: SiemAlertConfigComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'ssl-vpn-stats',
        component: SslVpnStatsComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'siem-agent-alerts-config',
        component: SiemAgentAlertsConfigComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'Compliance-Config',
        component: ComplianceConfigComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'agent-based-alert-config',
        component: AgentBasedAlertConfigComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'security-analysis',
        component: SecurityAnalysisComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'single-page',
        component: SinglePageComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'custom-dashboard',
        component: CustomDashboardComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'user-block-config',
        component: UserBlockConfigComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'agent-details',
        component: AgentDetailsComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'email',
        component: EmailComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'siem-stats-pages',
        loadChildren: () => import('./siem-stats-pages/siem-stats-pages.module').then(m => m.SiemStatsPagesModule),
      },
      {
        path: 'statistics',
        loadChildren: () => import('./statistics/statistics.module').then(m => m.StatisticsModule),
      },
      {
        path: 'ddos',
        loadChildren: () => import('./ddos/ddos.module').then(m => m.DDOSModule),
      },
      /* As of now we have hidden the IDS Page.
      {
        path: 'ids',
        component: IDSComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },*/
      {
        path: 'ips',
        component: IPSComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },  
      {
        path: 'ids',
        component: IDSComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },     
      {
        path: 'web-filter',
        loadChildren: () => import('./web-filter/web-filter.module').then(m => m.WebFilterModule),
      },      
      {
        path: 'details-pages',
        loadChildren: () => import('./details-pages/details-pages.module').then(m => m.DetailsPagesModule),
      },
      {
        path: 'global-alerts',
        component: GlobalAlertsComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'scan-reports',
        component: ScanReportsComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'login-stats',
        component: LoginStatsComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },

      {
        path: 'monitoring',
        component: LiveMonitoringComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      }, 
      {
        path: 'help',
        loadChildren: () => import('./help/help.module').then(m => m.HelpModule),
      },
      {
        path: 'reports',
        component: ReportsComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: 'reports-config',
        component: ReportsConfigComponent,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
       {
        path: 'certificate-file',
        component: CertificateFileComponent ,
        canActivate: [AuthGuard],
        data: { roles: [Role.User, Role.Admin] },
      },
      {
        path: '',
        redirectTo: 'monitoring',
        pathMatch: 'full',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {
}
