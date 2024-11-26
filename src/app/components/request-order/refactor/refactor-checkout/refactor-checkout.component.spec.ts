import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RefactorCheckoutComponent } from './refactor-checkout.component';

describe('RefactorCheckoutComponent', () => {
  let component: RefactorCheckoutComponent;
  let fixture: ComponentFixture<RefactorCheckoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RefactorCheckoutComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RefactorCheckoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
