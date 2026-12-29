import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillGenerator } from './bill-generator';

describe('BillGenerator', () => {
  let component: BillGenerator;
  let fixture: ComponentFixture<BillGenerator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BillGenerator],
    }).compileComponents();

    fixture = TestBed.createComponent(BillGenerator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
