import { NgModule } from '@angular/core';
import { NgxEchartsModule } from 'ngx-echarts';
import { ThemeModule } from '../../@theme/theme.module';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { NbCardModule, NbSpinnerModule, NbProgressBarModule, NbAlertModule, NbSelectModule, NbButtonModule, NbIconModule, NbTooltipModule } from '@nebular/theme';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AnalyticsComponent } from './analytics.component';
import { DeviceBwutilInboundChartComponent } from './device-bwutil-inbound-chart/device-bwutil-inbound-chart.component';
import { DeviceBwutilOutboundChartComponent } from './device-bwutil-outbound-chart/device-bwutil-outbound-chart.component';
import { DeviceJitterChartComponent } from './device-jitter-chart/device-jitter-chart.component';
import { DevicePacketLossChartComponent } from './device-packet-loss-chart/device-packet-loss-chart.component';
import { DeviceLatencyChartComponent } from './device-latency-chart/device-latency-chart.component';
import { IspUptimeComponent } from './isp-uptime/isp-uptime.component';
import { CpuMemChartComponent } from './cpu-mem-chart/cpu-mem-chart.component';
import { InterfaceStatusComponent } from './interface-status/interface-status.component';
import { DeviceAlertsComponent } from './device-alerts/device-alerts.component';
import { MpsecStatusComponent } from './mpsec-status/mpsec-status.component';
import { ApplicationVisibilityChartComponent } from './application-visibility-chart/application-visibility-chart.component';
import { WanOptStatsChartComponent } from './wan-opt-stats-chart/wan-opt-stats-chart.component';
import { DeviceWanDataRateOutboundChartComponent } from './device-wan-data-rate-outbound-chart/device-wan-data-rate-outbound-chart.component';
import { DeviceWanDataRateInboundChartComponent } from './device-wan-data-rate-inbound-chart/device-wan-data-rate-inbound-chart.component';
import { InterfaceDiagnosticsComponent } from './interface-diagnostics/interface-diagnostics.component';
import { DeviceInfoComponent } from './device-info/device-info.component';
import { TopConversationsComponent } from './top-conversations/top-conversations.component';
import { ApplicationUsagePatternComponent } from './application-usage-pattern/application-usage-pattern.component';

const COMPONENTS = [
  AnalyticsComponent,
  DeviceBwutilInboundChartComponent,
  DeviceBwutilOutboundChartComponent,
  DeviceJitterChartComponent,
  DevicePacketLossChartComponent,
  DeviceLatencyChartComponent,
  IspUptimeComponent,
  CpuMemChartComponent,
  InterfaceStatusComponent,
  DeviceAlertsComponent,
  MpsecStatusComponent,
  ApplicationVisibilityChartComponent,
  WanOptStatsChartComponent,
  DeviceWanDataRateOutboundChartComponent,
  DeviceWanDataRateInboundChartComponent,
  InterfaceDiagnosticsComponent,
  DeviceInfoComponent,
  TopConversationsComponent,
  ApplicationUsagePatternComponent,
];

const MODULES = [
  ThemeModule,
  NgSelectModule,
  NgxEchartsModule.forRoot({
    echarts: () => import('echarts')
  }),
  Ng2SmartTableModule,
  NbCardModule,
  NbSpinnerModule,
  NbProgressBarModule,
  NbAlertModule,
  NbSelectModule,
  NbIconModule,
  NgbModule,
  NbButtonModule,
  NbTooltipModule,
  FormsModule,
  ReactiveFormsModule
];

@NgModule({
  imports: [...MODULES],
  declarations: [...COMPONENTS],
})
export class AnalyticsModule { }
