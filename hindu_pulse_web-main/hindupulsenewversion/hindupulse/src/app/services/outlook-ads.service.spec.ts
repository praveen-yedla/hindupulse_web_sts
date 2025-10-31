import { TestBed } from '@angular/core/testing';

import { OutlookAdsService } from './outlook-ads.service';

describe('OutlookAdsService', () => {
  let service: OutlookAdsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OutlookAdsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
