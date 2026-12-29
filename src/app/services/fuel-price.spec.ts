import { TestBed } from '@angular/core/testing';

import { FuelPrice } from './fuel-price';

describe('FuelPrice', () => {
  let service: FuelPrice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FuelPrice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
