import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewTopbarCategeoryOccasionComponent } from './new-topbar-categeory-occasion.component';

describe('NewTopbarCategeoryOccasionComponent', () => {
  let component: NewTopbarCategeoryOccasionComponent;
  let fixture: ComponentFixture<NewTopbarCategeoryOccasionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewTopbarCategeoryOccasionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NewTopbarCategeoryOccasionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
