import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewMegaMenuComponent } from './new-mega-menu.component';

describe('NewMegaMenuComponent', () => {
  let component: NewMegaMenuComponent;
  let fixture: ComponentFixture<NewMegaMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewMegaMenuComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NewMegaMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
