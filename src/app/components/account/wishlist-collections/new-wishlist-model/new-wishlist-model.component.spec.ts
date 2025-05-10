import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewWishlistModelComponent } from './new-wishlist-model.component';

describe('NewWishlistModelComponent', () => {
  let component: NewWishlistModelComponent;
  let fixture: ComponentFixture<NewWishlistModelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewWishlistModelComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NewWishlistModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
