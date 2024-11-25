import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeforeCheckoutRefactorComponent } from './before-checkout-refactor.component';

describe('BeforeCheckoutRefactorComponent', () => {
  let component: BeforeCheckoutRefactorComponent;
  let fixture: ComponentFixture<BeforeCheckoutRefactorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeforeCheckoutRefactorComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BeforeCheckoutRefactorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
