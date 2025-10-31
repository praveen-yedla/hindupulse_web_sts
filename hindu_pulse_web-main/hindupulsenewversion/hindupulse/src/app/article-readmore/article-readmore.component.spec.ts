import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArticleReadmoreComponent } from './article-readmore.component';

describe('ArticleReadmoreComponent', () => {
  let component: ArticleReadmoreComponent;
  let fixture: ComponentFixture<ArticleReadmoreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArticleReadmoreComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ArticleReadmoreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
