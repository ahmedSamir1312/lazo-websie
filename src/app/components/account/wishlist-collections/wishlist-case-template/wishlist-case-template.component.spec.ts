import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WishlistCaseTemplateComponent } from './wishlist-case-template.component';

describe('WishlistCaseTemplateComponent', () => {
  let component: WishlistCaseTemplateComponent;
  let fixture: ComponentFixture<WishlistCaseTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WishlistCaseTemplateComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WishlistCaseTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
 