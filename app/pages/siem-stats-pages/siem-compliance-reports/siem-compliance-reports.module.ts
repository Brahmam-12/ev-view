import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeModule } from '../../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbSpinnerModule,NbIconModule, NbProgressBarModule, NbSelectModule, NbButtonModule, NbDatepickerModule, NbInputModule, NbCheckboxModule, NbAlertModule, NbTimepickerModule, NbTooltipModule } from '@nebular/theme';
import { SiemComplianceAlertDetailsComponent } from './siem-compliance-alert-details/siem-compliance-alert-details.component';

import { NgxEchartsModule } from 'ngx-echarts';

const COMPONENTS = [
  SiemComplianceAlertDetailsComponent
];

const ENTRY_COMPONENTS = [
  SiemComplianceAlertDetailsComponent
];
const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,  
  NgSelectModule,
  Ng2SmartTableModule,
  NbCardModule,
  NbSpinnerModule,
  NbProgressBarModule,
  NbSelectModule,
  NbButtonModule,
  NbDatepickerModule,
  NbInputModule,
  FormsModule,
  NbIconModule,  
  NbCardModule, NbSpinnerModule,NbButtonModule,NbCheckboxModule, NbSelectModule, NbAlertModule,NbDatepickerModule,NbTimepickerModule, NbInputModule, NbIconModule, NbTooltipModule ,
NgxEchartsModule.forRoot({
  echarts: () => import('echarts')
}),
];

@NgModule({
  declarations: [...COMPONENTS],
  imports: [...MODULES],
  entryComponents:[...ENTRY_COMPONENTS]
})
export class SiemComplianceReportsModule { }
