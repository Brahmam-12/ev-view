import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxEchartsModule } from 'ngx-echarts';
import { NgSelectModule } from '@ng-select/ng-select';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbSpinnerModule, NbProgressBarModule, NbSelectModule, NbButtonModule, NbDatepickerModule, NbInputModule, NbIconModule } from '@nebular/theme';
import { WebFilterRoutingModule } from './web-filter-routing.module';

import { WebFilterComponent } from './web-filter.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UsersComponent } from './users/users.component';
import { CategoriesComponent } from './categories/categories.component';
import { RequestsDataComponent } from './dashboard/requestsData/requestsData.component';

const COMPONENTS = [
  WebFilterComponent,
  DashboardComponent,
  UsersComponent,
  CategoriesComponent,
  RequestsDataComponent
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
  NbIconModule,
  NbDatepickerModule,
  NbInputModule,
  FormsModule,
  WebFilterRoutingModule,
];

@NgModule({
  declarations: [...COMPONENTS],
  imports: [...MODULES],
})
export class WebFilterModule { }
