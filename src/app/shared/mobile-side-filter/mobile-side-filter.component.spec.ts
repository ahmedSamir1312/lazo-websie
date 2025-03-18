import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MobileSideFilterComponent } from './mobile-side-filter.component';

describe('MobileSideFilterComponent', () => {
  let component: MobileSideFilterComponent;
  let fixture: ComponentFixture<MobileSideFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MobileSideFilterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MobileSideFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
