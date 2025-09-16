import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxEchartsModule } from 'ngx-echarts';
import { NgSelectModule } from '@ng-select/ng-select';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbSpinnerModule, NbProgressBarModule, NbAlertModule, NbSelectModule, NbButtonModule, NbDatepickerModule,NbTimepickerModule, NbInputModule, NbIconModule, NbTooltipModule } from '@nebular/theme';
import { UserWebUsageComponent } from './user-web-usage.component';
import { UserWebDetailsComponent } from './user-web-details/user-web-details.component';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { MaxScreenPopUpComponent } from './max-screen-popup/maxScreenPopUp.component';

const COMPONENTS = [
  UserWebUsageComponent,
  MaxScreenPopUpComponent,
  UserWebDetailsComponent
];
const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,
  NgSelectModule,
  NgxEchartsModule.forRoot({
    echarts: () => import('echarts')
  }),
  Ng2SmartTableModule,
  NbCardModule,
  NbSpinnerModule,
  NbProgressBarModule,
  NbAlertModule,
  NbSelectModule,
  NbButtonModule,
  NbDatepickerModule,
  NbTimepickerModule.forRoot(),
  NbInputModule,
  NbIconModule,
  NbTooltipModule,  
  FormsModule,
  ScrollingModule
];

@NgModule({
  declarations: [...COMPONENTS, UserWebDetailsComponent],
  imports: [...MODULES],     
})
export class UserWebUsageModule { }
