import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RefactorCheckoutCartComponent } from './refactor-checkout-cart.component';

describe('RefactorCheckoutCartComponent', () => {
  let component: RefactorCheckoutCartComponent;
  let fixture: ComponentFixture<RefactorCheckoutCartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RefactorCheckoutCartComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RefactorCheckoutCartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
