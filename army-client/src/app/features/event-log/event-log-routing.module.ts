import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EventLogContainerComponent } from './containers/event-log-container/event-log-container.component';

const routes: Routes = [
  { path: '', component: EventLogContainerComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EventLogRoutingModule { }
