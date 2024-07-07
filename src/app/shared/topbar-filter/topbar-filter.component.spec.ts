import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopbarFilterComponent } from './topbar-filter.component';

describe('TopbarFilterComponent', () => {
  let component: TopbarFilterComponent;
  let fixture: ComponentFixture<TopbarFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopbarFilterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TopbarFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
