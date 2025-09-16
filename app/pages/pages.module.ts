import { NgModule } from '@angular/core';
import { NbMenuModule } from '@nebular/theme';
import { ThemeModule } from '../@theme/theme.module';

import { PagesComponent } from './pages.component';
import { PagesRoutingModule } from './pages-routing.module';

import { MapModule } from './map/map.module';
import { DevicesModule } from './devices/devices.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { AlertsModule } from './alerts/alerts.module';
import { UsersModule } from './users/users.module';
import { GlobalAlertsModule } from './global-alerts/global-alerts.module';
import { LiveMonitoringModule } from './live-monitoring/live-monitoring.module';
import { ReportsModule } from './reports/reports.module';
import { ReportsConfigModule } from './reports-config/reports-config.module';
import { LoginStatsModule } from './login-stats/login-stats.module';
import { SiemStatsPagesComponent } from './siem-stats-pages/siem-stats-pages.component';
import { EV3DashboardModule } from './ev3-dashboard/ev3-dashboard.module';
import { AgentDetailsModule } from './agent-details/agent-details.module';
import { SiemAgentAlertsModule } from './siem-agent-alerts-config/siem-agent-alerts-config.module';
import { SiemAgentBasedAlertsModule } from './agent-based-alert-config/agent-based-alert-config.module';
import { SecurityAnalysisModule } from './security-analysis/security-analysis.module'; 
import { IDSModule } from './ids/ids.module';
import { SslVpnStatsModule } from './ssl-vpn-stats/ssl-vpn-stats.module';
import { ComplianceConfigModule } from './Compliance-config/Compliance-config.module';
import { UserBlockConfigModule } from './user-block-config/user-config.module';
import { ScanReportModule } from './scan-reports/scan-reports.module';
import { SinglePageModule } from './single-page-report/single-page.module';
import { DlpreportModule } from './dlp-report/dlp-report.module';

const PAGES_COMPONENTS = [
  PagesComponent,
];

const MODULES = [
  PagesRoutingModule,
  ThemeModule,
  NbMenuModule,
  EV3DashboardModule,
  MapModule,
  DevicesModule,
  AnalyticsModule,
  AlertsModule,
  UsersModule,
  GlobalAlertsModule,
  LiveMonitoringModule,
  ReportsModule,
  ReportsConfigModule,
  LoginStatsModule,
  AgentDetailsModule,
  SiemAgentAlertsModule,
  SiemAgentBasedAlertsModule,
  SecurityAnalysisModule,
  IDSModule,
  SslVpnStatsModule,
  ComplianceConfigModule,
  UserBlockConfigModule,
  ScanReportModule,
  SinglePageModule,
  DlpreportModule
];

@NgModule({
  imports: [...MODULES],
  declarations: [ ...PAGES_COMPONENTS,SiemStatsPagesComponent],
})
export class PagesModule {
}
