import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WebFilterComponent } from './web-filter.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CategoriesComponent } from './categories/categories.component';
import { UsersComponent } from './users/users.component';

const routes: Routes = [{
  path: '',
  component: WebFilterComponent,
  children: [
    {
      path: 'dashboard',
      component: DashboardComponent,
    },
    {
      path: 'categories',
      component: CategoriesComponent,
    },
    {
      path: 'users',
      component: UsersComponent,
    },
  ]
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WebFilterRoutingModule {

}
