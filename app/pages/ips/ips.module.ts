import { NgModule } from '@angular/core';
import { AgmCoreModule } from '@agm/core';
import { CommonModule } from '@angular/common';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxEchartsModule } from 'ngx-echarts';
import { NgSelectModule } from '@ng-select/ng-select';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbSpinnerModule,NbIconModule, NbProgressBarModule, NbSelectModule, NbButtonModule, NbDatepickerModule, NbInputModule } from '@nebular/theme';

import { IPSComponent } from './ips.component';

const COMPONENTS = [
  IPSComponent,      
];

const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,
  NgxEchartsModule.forRoot({
    echarts: () => import('echarts')
  }),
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
];

@NgModule({
  declarations: [...COMPONENTS],
  imports: [...MODULES,
    AgmCoreModule.forRoot({
      apiKey: 'AIzaSyDnQXG9qW548D-SNiovkXTH_VTKHx2MPh8',
    }),
  ],
})
export class IDSModule { }
