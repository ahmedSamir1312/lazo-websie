import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftCheckoutFormComponent } from './soft-checkout-form.component';

describe('SoftCheckoutFormComponent', () => {
  let component: SoftCheckoutFormComponent;
  let fixture: ComponentFixture<SoftCheckoutFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoftCheckoutFormComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SoftCheckoutFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
