import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxEchartsModule } from 'ngx-echarts';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbAlertModule, NbSelectModule, NbButtonModule, NbDatepickerModule, NbInputModule, NbSpinnerModule } from '@nebular/theme';

import { ReportsComponent } from './reports.component';
import { ApplicationsReportChartComponent } from './applications-report-chart/applications-report-chart.component';
import { WanDataRateReportChartComponent } from './wan-data-rate-report-chart/wan-data-rate-report-chart.component';
import { JitterReportChartComponent } from './jitter-report-chart/jitter-report-chart.component';
import { LatencyReportChartComponent } from './latency-report-chart/latency-report-chart.component';
import { PacketLossReportChartComponent } from './packet-loss-report-chart/packet-loss-report-chart.component';
import { CpuMemReportChartComponent } from './cpu-mem-report-chart/cpu-mem-report-chart.component';
import { AppHostsReportChartComponent } from './app-hosts-report-chart/app-hosts-report-chart.component';
import { AppPatternsReportChartComponent } from './app-patterns-report-chart/app-patterns-report-chart.component';
import { AppProtocolsReportChartComponent } from './app-protocols-report-chart/app-protocols-report-chart.component';
import { AppSessionsReportComponent } from './app-sessions-report/app-sessions-report.component';
import { InterfaceUsageReportChartComponent } from './interface-usage-report-chart/interface-usage-report-chart.component';
import { BwutilReportChartComponent } from './bwutil-report-chart/bwutil-report-chart.component';

const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,
  NgxEchartsModule.forRoot({
    echarts: () => import('echarts')
  }),
  NgSelectModule,
  FormsModule,
  NbCardModule,
  NbAlertModule,
  NbSelectModule,
  NbButtonModule,
  NbDatepickerModule,
  NbInputModule,
  NbSpinnerModule,
];

const COMPONENTS = [
  ReportsComponent,
  ApplicationsReportChartComponent,
  WanDataRateReportChartComponent,
  JitterReportChartComponent,
  LatencyReportChartComponent,
  PacketLossReportChartComponent,
  CpuMemReportChartComponent,
  AppHostsReportChartComponent,
  AppPatternsReportChartComponent,
  AppProtocolsReportChartComponent,
  AppSessionsReportComponent,
  InterfaceUsageReportChartComponent
];

@NgModule({
  imports: [...MODULES],
  declarations: [...COMPONENTS, BwutilReportChartComponent]
})
export class ReportsModule { }
