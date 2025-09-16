import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbSpinnerModule,NbIconModule, NbProgressBarModule,NbTimepickerModule, NbSelectModule, NbButtonModule, NbDatepickerModule, NbInputModule } from '@nebular/theme';
import { SslVpnStatsComponent } from './ssl-vpn-stats.component';
import { DrilldownPopupComponent } from './drilldown-popup/drilldown-popup.component';

const COMPONENTS = [
    SslVpnStatsComponent,
    DrilldownPopupComponent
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
  NbDatepickerModule,
  NbInputModule,
  FormsModule,
  NbIconModule,  
    NbDatepickerModule,
    NbTimepickerModule.forRoot(),
];

@NgModule({
  declarations: [...COMPONENTS],
  imports: [...MODULES],
})
export class SslVpnStatsModule { }
