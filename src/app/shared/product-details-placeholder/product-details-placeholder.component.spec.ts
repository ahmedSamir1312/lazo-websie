import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDetailsPlaceholderComponent } from './product-details-placeholder.component';

describe('ProductDetailsPlaceholderComponent', () => {
  let component: ProductDetailsPlaceholderComponent;
  let fixture: ComponentFixture<ProductDetailsPlaceholderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetailsPlaceholderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProductDetailsPlaceholderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
