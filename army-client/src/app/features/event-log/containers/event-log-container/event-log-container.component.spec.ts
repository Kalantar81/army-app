import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventLogContainerComponent } from './event-log-container.component';

describe('EventLogContainerComponent', () => {
  let component: EventLogContainerComponent;
  let fixture: ComponentFixture<EventLogContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EventLogContainerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventLogContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
