import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileintegrityComponent } from './fileintegrity.component';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbSpinnerModule, NbButtonModule, NbCheckboxModule, NbSelectModule, NbAlertModule, NbDatepickerModule, NbTimepickerModule, NbInputModule, NbIconModule, NbTooltipModule } from '@nebular/theme';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { ThemeModule } from 'app/@theme/theme.module';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { NgxEchartsModule } from 'ngx-echarts';
import { DescriptionRenderComponent } from './default-render/default-render.component';


const COMPONENTS = [
  FileintegrityComponent,
]

const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,
  NbCardModule,
  Ng2SmartTableModule,
  FormsModule,
  NgSelectModule,
  NbSpinnerModule,
    NbCardModule, NbSpinnerModule,NbButtonModule,NbCheckboxModule, NbSelectModule, NbAlertModule,NbDatepickerModule,NbTimepickerModule, NbInputModule, NbIconModule, NbTooltipModule ,
NgxEchartsModule.forRoot({
  echarts: () => import('echarts')
}),
];

@NgModule({
  imports: [...MODULES],
  declarations: [ ...COMPONENTS, DescriptionRenderComponent, ],
})

export class FileintegrityModule { }
