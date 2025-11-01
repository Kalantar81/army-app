import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ServicesContainerComponent } from './containers/services-container/services-container.component';

const routes: Routes = [
  { path: '', component: ServicesContainerComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ServicesRoutingModule { }
