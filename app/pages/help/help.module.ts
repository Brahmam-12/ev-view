import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbAlertModule, NbSelectModule, NbButtonModule, NbDatepickerModule, NbInputModule } from '@nebular/theme';
import { HelpRoutingModule } from './help-routing.module';

import { HelpComponent } from './help.component';
import { AboutComponent } from './about/about.component';
import { DocsComponent } from './docs/docs.component';

const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,
  NgSelectModule,
  Ng2SmartTableModule,
  FormsModule,
  NbCardModule,
  NbAlertModule,
  NbSelectModule,
  NbButtonModule,
  NbDatepickerModule,
  NbInputModule,
  HelpRoutingModule
];

const COMPONENTS = [
  HelpComponent,
  AboutComponent,
  DocsComponent
];

@NgModule({
  imports: [...MODULES],
  declarations: [...COMPONENTS]
})
export class HelpModule { }
