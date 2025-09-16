import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NbCardModule, NbSpinnerModule, NbButtonModule, NbInputModule, NbCheckboxModule, NbSelectModule, NbAlertModule } from '@nebular/theme';
import { SiemAlertConfigComponent } from './siem-alert-config.component';
 import { AddSiemAlertConfigComponent } from './add-siem-alert-config/add-siem-alert-config.component';
 import { DeleteSiemAlertConfigComponent } from './delete-siem-alert-config/delete-siem-alert-config.component';
 import { EditSiemAlertConfigComponent } from './edit-siem-alert-config/edit-siem-alert-config.component';

const COMPONENTS = [
    SiemAlertConfigComponent,
    AddSiemAlertConfigComponent
];

const ENTRY_COMPONENTS = [
    AddSiemAlertConfigComponent
];

const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,
  NbCardModule,
  Ng2SmartTableModule,
  FormsModule,
  NbSpinnerModule,
  NbButtonModule,
  NbInputModule,
  NbCheckboxModule,
  NbSelectModule,
  NbAlertModule,
  NgSelectModule
];

@NgModule({
  imports: [...MODULES],
  declarations: [...COMPONENTS,DeleteSiemAlertConfigComponent,EditSiemAlertConfigComponent],
  entryComponents: [...ENTRY_COMPONENTS]
})
export class SiemAlertsModule { }
