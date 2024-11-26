import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HardCheckoutFormComponent } from './hard-checkout-form.component';

describe('HardCheckoutFormComponent', () => {
  let component: HardCheckoutFormComponent;
  let fixture: ComponentFixture<HardCheckoutFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HardCheckoutFormComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HardCheckoutFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
