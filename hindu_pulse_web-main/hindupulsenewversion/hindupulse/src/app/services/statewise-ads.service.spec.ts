import { TestBed } from '@angular/core/testing';

import { StatewiseAdsService } from './statewise-ads.service';

describe('StatewiseAdsService', () => {
  let service: StatewiseAdsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StatewiseAdsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
