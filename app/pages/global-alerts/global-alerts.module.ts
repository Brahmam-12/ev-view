import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxEchartsModule } from 'ngx-echarts';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NbCardModule, NbSpinnerModule, NbSelectModule, NbIconModule, NbRadioModule, NbButtonModule } from '@nebular/theme';
import { GlobalAlertsComponent } from './global-alerts.component';

const COMPONENTS = [
  GlobalAlertsComponent
];

const MODULES = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  NgxEchartsModule.forRoot({
    echarts: () => import('echarts')
  }),
  NbCardModule,
  NbSpinnerModule,
  NbSelectModule,
  NbIconModule,
  NbRadioModule,
  NbButtonModule,
  Ng2SmartTableModule,
  NgSelectModule,
];

@NgModule({
  declarations: [...COMPONENTS],
  imports: [...MODULES]
})
export class GlobalAlertsModule { }
