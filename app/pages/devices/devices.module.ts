import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { NgSelectModule } from '@ng-select/ng-select';
import { NbCardModule, NbSpinnerModule, NbButtonModule, NbInputModule,NbCheckboxModule, NbIconModule, NbRadioModule, NbSelectModule, NbTooltipModule, NbCalendarModule } from '@nebular/theme';
import { FormsModule } from '@angular/forms';
import { DevicesComponent } from './devices.component';
import { AddDeviceComponent, } from './add-device/add-device.component';
import { EditDeviceComponent } from './edit-device/edit-device.component';
import { DeleteDeviceComponent } from './delete-device/delete-device.component';
import { EditAddRouterComponent } from './edit-device/edit-add-router-ip/edit-add-router.component';
import { EditRoutersComponent } from './edit-device/edit-routers-ip/edit-routers.component';
import { DeleteRouterdataComponent } from './edit-device/delete-router/delete-routerdata.component';

const COMPONENTS = [
  DevicesComponent,
  AddDeviceComponent,
  EditDeviceComponent,
  DeleteDeviceComponent,
  EditAddRouterComponent,
  EditRoutersComponent,
  DeleteRouterdataComponent
];

const ENTRY_COMPONENTS = [
  AddDeviceComponent,
  EditDeviceComponent,
  DeleteDeviceComponent,
  EditAddRouterComponent,
  EditRoutersComponent,
  DeleteRouterdataComponent
];

const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,
  NbCheckboxModule,
  Ng2SmartTableModule,
  NgSelectModule,
  NbCardModule,
  NbSpinnerModule,
  NbButtonModule,
  NbInputModule,
  NbIconModule,
  NbRadioModule,
  NbSelectModule,
  NbTooltipModule,
  FormsModule,
  NbCalendarModule
];

@NgModule({
  imports: [...MODULES],
  declarations: [...COMPONENTS],
  entryComponents: [...ENTRY_COMPONENTS],
})

export class DevicesModule { }
