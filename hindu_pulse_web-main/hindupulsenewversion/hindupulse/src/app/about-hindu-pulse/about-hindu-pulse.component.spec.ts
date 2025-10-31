import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutHinduPulseComponent } from './about-hindu-pulse.component';

describe('AboutHinduPulseComponent', () => {
  let component: AboutHinduPulseComponent;
  let fixture: ComponentFixture<AboutHinduPulseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutHinduPulseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AboutHinduPulseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
