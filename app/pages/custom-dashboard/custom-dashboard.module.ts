import { NgModule } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { NgSelectModule } from '@ng-select/ng-select';
import { ThemeModule } from '../../@theme/theme.module';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbButtonModule, NbSelectModule, NbInputModule, NbCheckboxModule, NbSpinnerModule,NbRadioModule } from '@nebular/theme';
import { CustomDashboardComponent } from './custom-dashboard.component';
import { EditCustomDashboardComponent } from './edit-custom-dashboard/edit-custom-dashboard.component';

const COMPONENTS = [
CustomDashboardComponent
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
  NgSelectModule,
  NbCheckboxModule,
  FormsModule,
  NbRadioModule,
  NbSpinnerModule
];

const ENTRY_COMPONENTS = [

];


@NgModule({
  declarations: [...COMPONENTS, EditCustomDashboardComponent],
  imports: [...MODULES],
  entryComponents: [...ENTRY_COMPONENTS]
})
export class CustomDashboardModule { }
