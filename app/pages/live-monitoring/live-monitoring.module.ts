import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxEchartsModule } from 'ngx-echarts';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { NgSelectModule } from '@ng-select/ng-select';
import { ThemeModule } from '../../@theme/theme.module';
import { CommonModule } from '@angular/common';
import { NbCardModule, NbSpinnerModule, NbButtonModule,NbCheckboxModule, NbTooltipModule,NbToggleModule, NbAlertModule,NbIconModule } from '@nebular/theme';
import { LiveMonitoringComponent } from './live-monitoring.component';
// import { NavpopComponent } from './navpop/navpop.component';
import { NavpopComponent } from './navpop/navpop.component';

const COMPONENTS = [
  LiveMonitoringComponent
];

const MODULES = [
  ThemeModule,
  FormsModule,
  NgxEchartsModule.forRoot({
    echarts: () => import('echarts')
  }),
  Ng2SmartTableModule,
  NgSelectModule,
  CommonModule,
  NbCardModule,
  NbSpinnerModule,
  NbButtonModule,
  NbCheckboxModule,
  NbTooltipModule,
  NbAlertModule,
  NbToggleModule,
  NbIconModule
];

@NgModule({
  declarations: [...COMPONENTS,NavpopComponent],
  imports: [...MODULES]
})
export class LiveMonitoringModule { }
