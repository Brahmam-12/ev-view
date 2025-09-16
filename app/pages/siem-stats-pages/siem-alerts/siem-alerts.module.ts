import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { ThemeModule } from '../../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NbCardModule, NbSpinnerModule, NbButtonModule,NbCheckboxModule, NbSelectModule, NbAlertModule,NbDatepickerModule,NbTimepickerModule, NbInputModule, NbIconModule, NbTooltipModule  } from '@nebular/theme';
import { SiemAlertsComponent } from './siem-alerts.component';
import { NgxEchartsModule } from 'ngx-echarts';
import { SiemAgentDetailsComponent } from './siem-agent-details/siem-agent-details.component';
import { SiemRoutingModule } from './siem-alerts-routing.module';
import { TopAgentDetailsComponent } from './top-agent-details/top-agent-details.component';
import { TopMitreTacticsDetailsComponent } from './top-mitre-tactics-details/top-mitre-tactics-details.component';


const COMPONENTS = [
  SiemAlertsComponent,
  SiemAgentDetailsComponent,
  TopAgentDetailsComponent,
  TopMitreTacticsDetailsComponent
];

const ENTRY_COMPONENTS = [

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
SiemRoutingModule,
NbCardModule, NbSpinnerModule,NbButtonModule,NbCheckboxModule, NbSelectModule, NbAlertModule,NbDatepickerModule,NbTimepickerModule, NbInputModule, NbIconModule, NbTooltipModule ,
NgxEchartsModule.forRoot({
  echarts: () => import('echarts')
}),
];

@NgModule({
  imports: [...MODULES],
  declarations: [...COMPONENTS ],
  entryComponents: [...ENTRY_COMPONENTS]
})
export class SiemAlertsModule { }
