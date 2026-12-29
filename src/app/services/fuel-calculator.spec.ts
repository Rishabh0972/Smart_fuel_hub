import { TestBed } from '@angular/core/testing';

import { FuelCalculator } from './fuel-calculator';

describe('FuelCalculator', () => {
  let service: FuelCalculator;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FuelCalculator);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
