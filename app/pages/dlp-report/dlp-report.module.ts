import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxEchartsModule } from 'ngx-echarts';
import { NgSelectModule } from '@ng-select/ng-select';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { NbCardModule, NbSpinnerModule, NbProgressBarModule, NbAlertModule, NbSelectModule, NbButtonModule, NbDatepickerModule,NbTimepickerModule, NbInputModule, NbIconModule, NbTooltipModule } from '@nebular/theme';
import { DlpReportComponent } from './dlp-report.component';
import { ThreatUrlRendererComponent } from './dlp-report.component';
import { DlpDrilldownPopupComponent } from './drilldown-popup/drilldown-popup.component';
import{ ThreatUrldrillRendererComponent } from './drilldown-popup/drilldown-popup.component';

const MODULES = [
    CommonModule,
  ThemeModule,
  NgbModule,
  NgSelectModule,
  NgxEchartsModule.forRoot({
    echarts: () => import('echarts')
  }),
  Ng2SmartTableModule,
  NbCardModule,
  FormsModule,
  NbSpinnerModule,
  NbProgressBarModule,
  NbAlertModule,
  NbSelectModule,
  NbButtonModule,
  NbDatepickerModule,
  NbTimepickerModule.forRoot(),
  NbInputModule,
  NbIconModule,
  NbTooltipModule,
  ];
  
  const COMPONENTS = [
    DlpReportComponent,
    ThreatUrlRendererComponent,
    DlpDrilldownPopupComponent,
    ThreatUrldrillRendererComponent
  ];
  
  @NgModule({
    imports: [...MODULES],
    declarations: [...COMPONENTS]
  })
  export class DlpreportModule { }
  