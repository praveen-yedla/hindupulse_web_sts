import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivacyandPoliciesComponent } from './privacyand-policies.component';

describe('PrivacyandPoliciesComponent', () => {
  let component: PrivacyandPoliciesComponent;
  let fixture: ComponentFixture<PrivacyandPoliciesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrivacyandPoliciesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PrivacyandPoliciesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
