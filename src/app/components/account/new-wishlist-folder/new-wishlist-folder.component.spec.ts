import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewWishlistFolderComponent } from './new-wishlist-folder.component';

describe('NewWishlistFolderComponent', () => {
  let component: NewWishlistFolderComponent;
  let fixture: ComponentFixture<NewWishlistFolderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewWishlistFolderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NewWishlistFolderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
