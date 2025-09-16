import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbSpinnerModule, NbProgressBarModule, NbAlertModule, NbSelectModule, NbButtonModule, NbDatepickerModule,NbInputModule, NbIconModule, NbTooltipModule } from '@nebular/theme';
import { SecurityAnalysisComponent } from './security-analysis.component';


const components = [
  SecurityAnalysisComponent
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
  NbAlertModule,
  NbSelectModule,
  NbButtonModule,
  NbDatepickerModule,
  NbInputModule,
  NbIconModule,
  NbTooltipModule,
  FormsModule,
];


@NgModule({
  declarations: [...components],
  imports: [...MODULES],
})
export class SecurityAnalysisModule { }
