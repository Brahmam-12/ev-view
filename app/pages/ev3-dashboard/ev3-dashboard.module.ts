import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxEchartsModule } from 'ngx-echarts';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { NgSelectModule } from '@ng-select/ng-select';
import { ThemeModule } from '../../@theme/theme.module';
import { CommonModule } from '@angular/common';
import { NbCardModule, NbSpinnerModule, NbButtonModule, NbTooltipModule,NbCheckboxModule, NbAlertModule,NbSelectModule, NbToggleModule, NbIconModule } from '@nebular/theme';
import { Ev3DashboardComponent } from './ev3-dashboard.component';
import { LinkViewComponent } from './link/link-view.component';
import { AgentDetailsPopupComponent } from './agent-details-popup/agent-details-popup.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

const COMPONENTS = [
Ev3DashboardComponent,
LinkViewComponent,
AgentDetailsPopupComponent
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
  NbIconModule,
  NbSelectModule,
  NgbModule
];

@NgModule({
  declarations: [...COMPONENTS],
  imports: [...MODULES]
})
export class EV3DashboardModule { }
