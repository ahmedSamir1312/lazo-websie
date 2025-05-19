import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResetCartComponent } from './reset-cart.component';

describe('ResetCartComponent', () => {
  let component: ResetCartComponent;
  let fixture: ComponentFixture<ResetCartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResetCartComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ResetCartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
