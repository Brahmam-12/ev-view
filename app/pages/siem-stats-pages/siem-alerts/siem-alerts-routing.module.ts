import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SiemAlertsComponent } from './siem-alerts.component';

const routes: Routes = [{
    path: '',
    component: SiemAlertsComponent,
    children: [
      {
        path: 'siem-alerts',
        component: SiemAlertsComponent,
      },
     
    ],
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SiemRoutingModule {
}
