import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnauthWishlistComponent } from './unauth-wishlist.component';

describe('UnauthWishlistComponent', () => {
  let component: UnauthWishlistComponent;
  let fixture: ComponentFixture<UnauthWishlistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnauthWishlistComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UnauthWishlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
