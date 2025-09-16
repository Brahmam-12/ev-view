import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SiemStatsPagesRoutingModule } from './siem-stats-pages-routing.module';
import { NbCardModule, NbSpinnerModule, NbButtonModule,NbCheckboxModule, NbSelectModule, NbAlertModule,NbDatepickerModule,NbTimepickerModule, NbInputModule, NbIconModule, NbTooltipModule  } from '@nebular/theme';
import { ThemeModule } from 'app/@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxEchartsModule } from 'ngx-echarts';
import { SiemAlertDetailsComponent } from './siem-alerts/siem-alert-details/siem-alert-details.component';
import { SiemAlertCountDetailsComponent } from './siem-alerts/siem-alert-count-details/siem-alert-count-details.component';
import { SiemComplianceReportsComponent } from './siem-compliance-reports/siem-compliance-reports.component';


const COMPONENTS = [
  SiemAlertDetailsComponent,
  SiemComplianceReportsComponent,
  SiemAlertCountDetailsComponent
];
const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,
  NbCardModule,
  Ng2SmartTableModule,
  FormsModule,
  NgSelectModule,
  NbSpinnerModule,
    SiemStatsPagesRoutingModule,
    NbCardModule, NbSpinnerModule,NbButtonModule,NbCheckboxModule, NbSelectModule, NbAlertModule,NbDatepickerModule,NbTimepickerModule, NbInputModule, NbIconModule, NbTooltipModule ,
NgxEchartsModule.forRoot({
  echarts: () => import('echarts')
}),
];

@NgModule({
  imports: [...MODULES],
  declarations: [ ...COMPONENTS ],
})

 

export class SiemStatsPagesModule { }
