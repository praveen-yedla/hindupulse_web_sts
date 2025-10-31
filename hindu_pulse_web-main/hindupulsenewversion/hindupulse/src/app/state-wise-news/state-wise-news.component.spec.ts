import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StateWiseNewsComponent } from './state-wise-news.component';

describe('StateWiseNewsComponent', () => {
  let component: StateWiseNewsComponent;
  let fixture: ComponentFixture<StateWiseNewsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StateWiseNewsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StateWiseNewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
