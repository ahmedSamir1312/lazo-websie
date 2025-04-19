import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MobileCategoryFilterComponent } from './mobile-category-filter.component';

describe('MobileCategoryFilterComponent', () => {
  let component: MobileCategoryFilterComponent;
  let fixture: ComponentFixture<MobileCategoryFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MobileCategoryFilterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MobileCategoryFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
