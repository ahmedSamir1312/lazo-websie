import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MobileCategortyOccasionComponent } from './mobile-categorty-occasion.component';

describe('MobileCategortyOccasionComponent', () => {
  let component: MobileCategortyOccasionComponent;
  let fixture: ComponentFixture<MobileCategortyOccasionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MobileCategortyOccasionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MobileCategortyOccasionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
