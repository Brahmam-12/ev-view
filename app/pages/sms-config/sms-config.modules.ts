import { NgModule } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { ThemeModule } from '../../@theme/theme.module';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbButtonModule, NbSelectModule, NbInputModule, NbSpinnerModule, NbRadioModule } from '@nebular/theme';
import { SmsConfigComponent } from './sms-config.component';
import { AddSmsConfigComponent } from './add-sms-config/add-sms-config.component';
import { DeleteSmsConfigComponent } from './delete-sms-config/delete-sms-config.component';
import { EditSmsConfigComponent } from './edit-sms-config/edit-sms-config.component';


const COMPONENTS = [
SmsConfigComponent,
AddSmsConfigComponent,
DeleteSmsConfigComponent,
EditSmsConfigComponent
];

const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,
  NbButtonModule,
  NbSelectModule,
  NbInputModule,
  NbCardModule,
  Ng2SmartTableModule,
  FormsModule,
  NbSpinnerModule,
  NbRadioModule,
];

const ENTRY_COMPONENTS = [
  AddSmsConfigComponent,
  DeleteSmsConfigComponent,
  EditSmsConfigComponent
];


@NgModule({
  declarations: [...COMPONENTS],
  imports: [...MODULES],
  entryComponents: [...ENTRY_COMPONENTS]
})
export class SmsConfigModule { }
