import { NgModule } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { ThemeModule } from '../../@theme/theme.module';
import{ ScanReportsComponent } from './scan-reports.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbSpinnerModule,NbIconModule, NbTimepickerModule,NbDatepickerModule,NbProgressBarModule, NbSelectModule, NbButtonModule, NbInputModule } from '@nebular/theme';


const COMPONENTS = [
    ScanReportsComponent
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
    NbInputModule,
    NbIconModule ,
    FormsModule,   
     NbDatepickerModule,
        NbTimepickerModule.forRoot(),
];


@NgModule({
  declarations: [...COMPONENTS],
  imports: [...MODULES],
 
})
export class ScanReportModule { }
