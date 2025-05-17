import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeDateCalenderComponent } from './time-date-calender.component';

describe('TimeDateCalenderComponent', () => {
  let component: TimeDateCalenderComponent;
  let fixture: ComponentFixture<TimeDateCalenderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimeDateCalenderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TimeDateCalenderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
