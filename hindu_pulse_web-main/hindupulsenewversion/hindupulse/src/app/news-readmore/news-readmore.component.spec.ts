import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewsReadmoreComponent } from './news-readmore.component';

describe('NewsReadmoreComponent', () => {
  let component: NewsReadmoreComponent;
  let fixture: ComponentFixture<NewsReadmoreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewsReadmoreComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NewsReadmoreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
