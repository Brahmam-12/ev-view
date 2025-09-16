import { NgModule } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { ThemeModule } from '../../@theme/theme.module';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbButtonModule, NbSelectModule, NbInputModule, NbSpinnerModule } from '@nebular/theme';
import { EmailComponent } from './email.component';
import { AddEmailComponent } from './add-email/add-email.component';
import { EditEmailComponent } from './edit-email/edit-email.component';
import { DeleteEmailComponent } from './delete-email/delete-email.component';


const COMPONENTS = [
EmailComponent,
AddEmailComponent,
EditEmailComponent,
DeleteEmailComponent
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
  NbSpinnerModule
];

const ENTRY_COMPONENTS = [
  AddEmailComponent,
   EditEmailComponent,
   DeleteEmailComponent,
];


@NgModule({
  declarations: [...COMPONENTS],
  imports: [...MODULES],
  entryComponents: [...ENTRY_COMPONENTS]
})
export class EmailModule { }
