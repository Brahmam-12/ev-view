import { NgModule } from '@angular/core';
import { AgmCoreModule } from '@agm/core';
import { ThemeModule } from '../../@theme/theme.module';
import { MapComponent } from './map.component';
import { GmapsComponent } from './gmaps/gmaps.component';
import { NbCardModule, NbSpinnerModule, NbIconModule } from '@nebular/theme';

const MODULES = [
  ThemeModule,
  NbCardModule,
  NbSpinnerModule,
  NbIconModule
];

@NgModule({
  imports: [
    ...MODULES,
    AgmCoreModule.forRoot({
      apiKey: 'AIzaSyDnQXG9qW548D-SNiovkXTH_VTKHx2MPh8',
    }),
  ],
  exports: [GmapsComponent],
  declarations: [MapComponent, GmapsComponent],
})
export class MapModule { }
