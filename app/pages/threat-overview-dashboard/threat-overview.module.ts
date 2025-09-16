import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NbAccordionModule, NbCardModule, NbSpinnerModule, NbSelectModule, NbIconModule, NbDatepickerModule, NbTimepickerModule, NbInputModule, NbButtonModule } from '@nebular/theme';
import { DeviceStatsDrilldownComponent, SSLVPNDrilldownComponent, ThreatOverviewDashboardComponent } from './threat-overview-dashboard.component';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { NgxEchartsModule } from 'ngx-echarts';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [ThreatOverviewDashboardComponent, DeviceStatsDrilldownComponent, SSLVPNDrilldownComponent],
  imports: [
    CommonModule,
    NbAccordionModule,
    NbCardModule,
    Ng2SmartTableModule,
    NbSpinnerModule,
    NbSelectModule,
    FormsModule,
    NbIconModule,
    NgxEchartsModule.forRoot({
      echarts: () => import('echarts')
    }),
    NbDatepickerModule,
    NbTimepickerModule.forRoot(),
    NbInputModule,
    NbButtonModule
  ]
})
export class ThreatOverviewModule { }
