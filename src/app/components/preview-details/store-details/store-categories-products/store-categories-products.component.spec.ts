import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoreCategoriesProductsComponent } from './store-categories-products.component';

describe('StoreCategoriesProductsComponent', () => {
  let component: StoreCategoriesProductsComponent;
  let fixture: ComponentFixture<StoreCategoriesProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreCategoriesProductsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StoreCategoriesProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
