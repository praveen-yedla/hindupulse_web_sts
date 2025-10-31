import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutlookcommentsComponent } from './outlookcomments.component';

describe('OutlookcommentsComponent', () => {
  let component: OutlookcommentsComponent;
  let fixture: ComponentFixture<OutlookcommentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OutlookcommentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OutlookcommentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
