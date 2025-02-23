import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasswordMeterStrengthComponent } from './password-meter-strength.component';

describe('PasswordMeterStrengthComponent', () => {
  let component: PasswordMeterStrengthComponent;
  let fixture: ComponentFixture<PasswordMeterStrengthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasswordMeterStrengthComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PasswordMeterStrengthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
