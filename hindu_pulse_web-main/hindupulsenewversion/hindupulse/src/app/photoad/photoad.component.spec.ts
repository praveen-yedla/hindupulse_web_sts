import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhotoadComponent } from './photoad.component';

describe('PhotoadComponent', () => {
  let component: PhotoadComponent;
  let fixture: ComponentFixture<PhotoadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhotoadComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PhotoadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
