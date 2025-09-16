import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NbCardModule, NbSpinnerModule, NbButtonModule, NbInputModule, NbCheckboxModule, NbSelectModule, NbAlertModule } from '@nebular/theme';
import { AlertsComponent } from './alerts.component';
import { AddAlertComponent } from './add-alert/add-alert.component';
import { EditAlertComponent } from './edit-alert/edit-alert.component';
import { DeleteAlertComponent } from './delete-alert/delete-alert.component';

const COMPONENTS = [
  AlertsComponent,
  AddAlertComponent,
  EditAlertComponent,
  DeleteAlertComponent
];

const ENTRY_COMPONENTS = [
  AddAlertComponent,
  EditAlertComponent,
  DeleteAlertComponent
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
  declarations: [...COMPONENTS],
  entryComponents: [...ENTRY_COMPONENTS]
})
export class AlertsModule { }
