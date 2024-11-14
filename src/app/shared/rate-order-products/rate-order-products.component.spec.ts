import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RateOrderProductsComponent } from './rate-order-products.component';

describe('RateOrderProductsComponent', () => {
  let component: RateOrderProductsComponent;
  let fixture: ComponentFixture<RateOrderProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RateOrderProductsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RateOrderProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
