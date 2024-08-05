import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerticalGalleryComponent } from './vertical-gallery.component';

describe('VerticalGalleryComponent', () => {
  let component: VerticalGalleryComponent;
  let fixture: ComponentFixture<VerticalGalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerticalGalleryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VerticalGalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
