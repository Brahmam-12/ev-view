import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DDOSComponent } from './ddos.component';
import { DDOSIPHitsComponent } from './ddos-ip-hits/ddos-ip-hits.component';
import { MapComponent } from './map/map.component';
const routes: Routes = [{
  path: '',
  component: DDOSComponent,
  children: [    
    {
      path: 'ddos-ip-hits',
      component: DDOSIPHitsComponent,
    },
    {
      path: 'map',
      component: MapComponent,
    }
  ]
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DDOSRoutingModule {

}
