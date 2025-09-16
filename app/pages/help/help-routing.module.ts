import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HelpComponent } from './help.component';
import { AboutComponent } from './about/about.component';
//import { DocsComponent } from './docs/docs.component';

const routes: Routes = [{
  path: '',
  component: HelpComponent,
  children: [
    {
      path: 'about',
      component: AboutComponent,
    },
    //{
    //  path: 'docs',
    //  component: DocsComponent,
    //},
  ]
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HelpRoutingModule {
}
