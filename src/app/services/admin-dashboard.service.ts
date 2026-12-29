import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { BillService } from './bill-generator.service';
import { Bill } from '../models/bill.model';

@Injectable({
  providedIn: 'root'
})
export class AdminDashboardService {

  // Live bill history
  history$: Observable<Bill[]>;

  constructor(private billService: BillService) {
    this.history$ = this.billService.history$;
  }

  // ==========================
  // Bills
  // ==========================

  getBills(): Bill[] {
    return this.billService.getBills();
  }

  // ==========================
  // Dashboard Cards
  // ==========================

  getTotalRevenue(): number {

    return this.getBills().reduce(
      (sum, bill) => sum + bill.total,
      0
    );

  }

  getTotalBills(): number {

    return this.getBills().length;

  }

  getTotalFuelSold(): number {

    return this.getBills().reduce(
      (sum, bill) => sum + bill.quantity,
      0
    );

  }

  getTotalCustomers(): number {

    return new Set(
      this.getBills().map(
        bill => bill.vehicleNumber
      )
    ).size;

  }

  // ==========================
  // Recent Bills
  // ==========================

  getRecentBills(limit: number = 5): Bill[] {

    return this.getBills().slice(0, limit);

  }

  // ==========================
// Today's Bills
// ==========================

getTodayBills(): Bill[] {

  const today = new Date().toLocaleDateString();

  return this.getBills().filter(bill => {

    const billDate = new Date(bill.createdAt).toLocaleDateString();

    return billDate === today;

  });

}

// ==========================
// Today's Revenue
// ==========================

getTodayRevenue(): number {

  return this.getTodayBills().reduce(

    (sum, bill) => sum + bill.total,

    0

  );

}

// ==========================
// Average Bill
// ==========================

getAverageBill(): number {

  const bills = this.getBills();

  if (!bills.length) {

    return 0;

  }

  return this.getTotalRevenue() / bills.length;

}

// ==========================
// Highest Bill
// ==========================

getHighestBill(): number {

  const bills = this.getBills();

  if (!bills.length) {

    return 0;

  }

  return Math.max(...bills.map(b => b.total));

}

// ==========================
// Lowest Bill
// ==========================

getLowestBill(): number {

  const bills = this.getBills();

  if (!bills.length) {

    return 0;

  }

  return Math.min(...bills.map(b => b.total));

}

  // ==========================
  // Analytics
  // ==========================

  getRevenueByFuelType() {

    const result = {
      petrol: 0,
      diesel: 0,
      ev: 0
    };

    this.getBills().forEach(bill => {

      switch (bill.fuelType.toLowerCase()) {

        case 'petrol':
          result.petrol += bill.total;
          break;

        case 'diesel':
          result.diesel += bill.total;
          break;

        default:
          result.ev += bill.total;
          break;

      }

    });

    return result;

  }

  getFuelQuantityByType() {

    const result = {
      petrol: 0,
      diesel: 0,
      ev: 0
    };

    this.getBills().forEach(bill => {

      switch (bill.fuelType.toLowerCase()) {

        case 'petrol':
          result.petrol += bill.quantity;
          break;

        case 'diesel':
          result.diesel += bill.quantity;
          break;

        default:
          result.ev += bill.quantity;
          break;

      }

    });

    return result;

  }

}