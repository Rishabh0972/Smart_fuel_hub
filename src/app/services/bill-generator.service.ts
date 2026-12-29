import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Bill } from '../models/bill.model';

@Injectable({
  providedIn: 'root'
})
export class BillService {

  // Current Bill
  private currentBillSubject = new BehaviorSubject<Bill | null>(null);
  bill$ = this.currentBillSubject.asObservable();

  // Bill History
  private historySubject = new BehaviorSubject<Bill[]>([]);
  history$ = this.historySubject.asObservable();

  private billHistory: Bill[] = [];

  constructor() {
    this.loadBills();
  }

  // ==========================
  // Load Bills
  // ==========================

  private loadBills(): void {

    if (typeof window === 'undefined') {
      return;
    }

    const savedBills = localStorage.getItem('billHistory');

    if (savedBills) {

      this.billHistory = JSON.parse(savedBills);

    }

    this.historySubject.next([...this.billHistory]);

  }

  // ==========================
  // Save Bills
  // ==========================

  private saveBills(): void {

    if (typeof window !== 'undefined') {

      localStorage.setItem(
        'billHistory',
        JSON.stringify(this.billHistory)
      );

    }

    this.historySubject.next([...this.billHistory]);

  }

  // ==========================
  // Current Bill
  // ==========================

  setCurrentBill(bill: Bill): void {

    this.currentBillSubject.next(bill);

  }

  getCurrentBill(): Bill | null {

    return this.currentBillSubject.getValue();

  }

  // ==========================
  // Generate Bill
  // ==========================

  setBill(bill: Bill): void {

    this.currentBillSubject.next(bill);

    this.billHistory.unshift(bill);

    this.saveBills();

  }

  // ==========================
  // Bill History
  // ==========================

  getBills(): Bill[] {

    return [...this.billHistory];

  }

  // ==========================
  // Delete Bill
  // ==========================

  deleteBill(invoiceNo: string): void {

    this.billHistory = this.billHistory.filter(

      bill => bill.invoiceNo !== invoiceNo

    );

    this.saveBills();

  }

  // ==========================
  // Clear History
  // ==========================

  clearHistory(): void {

    this.billHistory = [];

    if (typeof window !== 'undefined') {

      localStorage.removeItem('billHistory');

    }

    this.historySubject.next([]);

  }

}