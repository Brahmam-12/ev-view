import { NgModule } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { ThemeModule } from '../../@theme/theme.module';
import { FormsModule } from '@angular/forms';
import { CertificateFileComponent } from './certificate-file.component';
import { NbCardModule, NbButtonModule, NbSelectModule, NbInputModule, NbRadioModule } from '@nebular/theme';


const COMPONENTS = [
  CertificateFileComponent
];

const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,
  NbButtonModule,
  NbSelectModule,
  NbInputModule,
  NbCardModule,
  FormsModule,
  NbRadioModule,
];


@NgModule({
  imports: [...MODULES],
  declarations: [...COMPONENTS,],
})

export class CertModule { }

