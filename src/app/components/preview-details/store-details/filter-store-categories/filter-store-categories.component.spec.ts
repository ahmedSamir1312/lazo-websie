import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterStoreCategoriesComponent } from './filter-store-categories.component';

describe('FilterStoreCategoriesComponent', () => {
  let component: FilterStoreCategoriesComponent;
  let fixture: ComponentFixture<FilterStoreCategoriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilterStoreCategoriesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FilterStoreCategoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
