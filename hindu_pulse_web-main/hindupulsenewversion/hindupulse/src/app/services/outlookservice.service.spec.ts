import { TestBed } from '@angular/core/testing';

import { OutlookserviceService } from './outlookservice.service';

describe('OutlookserviceService', () => {
  let service: OutlookserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OutlookserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
