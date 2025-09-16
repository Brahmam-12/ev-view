import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StatisticsComponent } from './statistics.component';
import { SystemComponent } from './system/system.component';
import { ApplicationComponent } from './application/application.component';
import { InterfaceComponent } from './interface/interface.component';
import { TunnelComponent } from './tunnel/tunnel.component';
import { WanDataRateComponent } from './wan-data-rate/wan-data-rate.component';
//import { WanOptComponent } from './wan-opt/wan-opt.component';
import { IpsecComponent } from './ipsec/ipsec.component';
import { MpsecQosComponent } from './mpsec-qos/mpsec-qos.component';
import { QosComponent } from './qos/qos.component';
import { BgpComponent } from './bgp/bgp.component';
import { OspfComponent } from './ospf/ospf.component';
import { ThreatStatsComponent } from './threats/threat-stats/threat-stats.component';
import { DnsFilterComponent } from './dns-filter/dns-filter.component';


const routes: Routes = [{
  path: '',
  component: StatisticsComponent,
  children: [
    {
      path: 'application',
      component: ApplicationComponent,
    },
    {
      path: 'bgp',
      component: BgpComponent,
    },
    {
      path: 'system',
      component: SystemComponent,
    },
    {
      path: 'wan-data-rate',
      component: WanDataRateComponent,
    },
    {
      path: 'tunnel',
      component: TunnelComponent,
    },
    //{
    //  path: 'wan-opt',
    //  component: WanOptComponent,
    //},
    {
      path: 'interface',
      component: InterfaceComponent,
    },
    {
      path: 'ipsec-tunnel',
      component: IpsecComponent,
    },
    
    {
      path: 'mpsec-qos',
      component: MpsecQosComponent,
    },
    {
      path: 'qos',
      component: QosComponent,
    },
    {
      path: 'ospf',
      component: OspfComponent,
    },
    {
      path: 'dns-filter',
      component: DnsFilterComponent,
    },
    {
      path: 'threat-stats',
      component: ThreatStatsComponent,
    },
  ],
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StatisticsRoutingModule {
}
