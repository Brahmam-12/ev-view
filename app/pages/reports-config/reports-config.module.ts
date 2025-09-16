import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { NbCardModule, NbAlertModule, NbButtonModule, NbInputModule, NbSpinnerModule, NbCheckboxModule,NbSelectModule } from '@nebular/theme';

import { ReportsConfigComponent, TableCheckboxComponent, DayPickerComponent,WeeklyPickerComponent ,MonthlyPickerComponent ,DynamicRenderComponent } from './reports-config.component';

const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,
  FormsModule,
  Ng2SmartTableModule,
  NbCardModule,
  NbAlertModule,
  NbButtonModule,
  NbInputModule,
  NbSpinnerModule,
  NbCheckboxModule,
  NbSelectModule,
];

const COMPONENTS = [
  ReportsConfigComponent,
  TableCheckboxComponent,
  DayPickerComponent,
  WeeklyPickerComponent ,
  DynamicRenderComponent,
  MonthlyPickerComponent
];

@NgModule({
  imports: [...MODULES],
  declarations: [...COMPONENTS]
})
export class ReportsConfigModule { }
