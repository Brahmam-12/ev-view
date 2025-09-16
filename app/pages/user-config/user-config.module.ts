import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NbCardModule, NbSpinnerModule } from '@nebular/theme';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { FormsModule } from '@angular/forms';
import { UserConfigComponent } from './user-config.component';

@NgModule({
  declarations: [UserConfigComponent],
  imports: [
    CommonModule,
    NbCardModule,
    Ng2SmartTableModule,
    FormsModule,
    NbSpinnerModule
  ]
})
export class UserConfigModule { }
