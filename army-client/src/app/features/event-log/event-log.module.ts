import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EventLogRoutingModule } from './event-log-routing.module';
import { EventLogContainerComponent } from './containers/event-log-container/event-log-container.component';


@NgModule({
  declarations: [
    EventLogContainerComponent
  ],
  imports: [
    CommonModule,
    EventLogRoutingModule
  ]
})
export class EventLogModule { }
