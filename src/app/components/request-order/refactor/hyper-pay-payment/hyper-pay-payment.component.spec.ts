import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HyperPayPaymentComponent } from './hyper-pay-payment.component';

describe('HyperPayPaymentComponent', () => {
  let component: HyperPayPaymentComponent;
  let fixture: ComponentFixture<HyperPayPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HyperPayPaymentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HyperPayPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
