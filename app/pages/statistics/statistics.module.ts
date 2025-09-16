import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxEchartsModule } from 'ngx-echarts';
import { NgSelectModule } from '@ng-select/ng-select';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbSpinnerModule, NbProgressBarModule, NbAlertModule, NbSelectModule, NbButtonModule, NbDatepickerModule,NbTimepickerModule, NbInputModule, NbIconModule, NbTooltipModule } from '@nebular/theme';
import { StatisticsRoutingModule } from './statistics-routing.module';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { threatsPopupComponent } from './threats/threats-popup/threats-popup.component';
import { StatisticsComponent } from './statistics.component';
import { SystemComponent } from './system/system.component';
import { ApplicationComponent } from './application/application.component';
import { WanDataRateComponent } from './wan-data-rate/wan-data-rate.component';
import { TunnelComponent } from './tunnel/tunnel.component';
import { WanOptComponent } from './wan-opt/wan-opt.component';
import { InterfaceComponent } from './interface/interface.component';
import { IpsecComponent } from './ipsec/ipsec.component';
import { MpsecQosComponent } from './mpsec-qos/mpsec-qos.component';
import { QosComponent } from './qos/qos.component';
import { BgpComponent } from './bgp/bgp.component';
import { OspfComponent } from './ospf/ospf.component';
import { ThreatStatsComponent } from './threats/threat-stats/threat-stats.component';
import { ThreatUrlRendererComponent } from './threats/threat-stats/threat-stats.component';
import{ ThreatDrilldownPopupComponent } from './threats/drilldown-popup/drilldown-popup.component';
import { DnsFilterComponent } from './dns-filter/dns-filter.component';



const COMPONENTS = [
  StatisticsComponent,
  SystemComponent,
  ApplicationComponent,
  WanDataRateComponent,
  TunnelComponent,
  WanOptComponent,
  InterfaceComponent,
  IpsecComponent,
  MpsecQosComponent,
  QosComponent,
  BgpComponent,
  OspfComponent,
  ThreatStatsComponent,
  threatsPopupComponent,
  ThreatUrlRendererComponent,
  DnsFilterComponent,
  ThreatDrilldownPopupComponent
];

const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,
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
  NbButtonModule,
  NbDatepickerModule,
  NbTimepickerModule.forRoot(),
  NbInputModule,
  NbIconModule,
  NbTooltipModule,
  StatisticsRoutingModule,
  FormsModule,
  NgMultiSelectDropDownModule.forRoot()
];

@NgModule({
  imports: [...MODULES],
  declarations: [...COMPONENTS],
})
export class StatisticsModule { }
