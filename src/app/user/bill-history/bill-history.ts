import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Bill } from '../../models/bill.model';
import { BillService } from '../../services/bill-generator.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bill-history',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './bill-history.html',
  styleUrl: './bill-history.css'
})
export class BillHistoryComponent implements OnInit {

  bills: Bill[] = [];

  filteredBills: Bill[] = [];

  search = '';
  totalBills = 0;

totalRevenue = 0;

averageBill = 0;

highestBill = 0;

selectedFilter = 'All';

  constructor(
  private billService: BillService,
  private router: Router
) {}

 ngOnInit(): void {

  this.billService.history$.subscribe(data => {

    console.log(data);

    this.bills = data;

    this.filteredBills = [...data];

    this.calculateStatistics();

  });

}

  filterBills(): void {

  const keyword = this.search.toLowerCase();

  this.filteredBills = this.bills.filter(bill =>

    bill.invoiceNo.toLowerCase().includes(keyword) ||

    bill.customerName.toLowerCase().includes(keyword) ||

    bill.vehicleNumber.toLowerCase().includes(keyword)

  );

  if (this.selectedFilter !== 'All') {

    const temp = this.bills;

    this.bills = [...this.filteredBills];

    this.applyFilter(this.selectedFilter);

    this.bills = temp;

  } else {

    this.calculateStatistics();

  }

}

  applyFilter(filter: string): void {

  this.selectedFilter = filter;

  const today = new Date();

  this.filteredBills = this.bills.filter(bill => {

    const billDate = new Date(bill.createdAt);

    switch (filter) {

      case 'Today':

        return billDate.toDateString() === today.toDateString();

      case 'Week': {

        const startOfWeek = new Date(today);

        startOfWeek.setDate(today.getDate() - today.getDay());

        startOfWeek.setHours(0, 0, 0, 0);

        const endOfWeek = new Date(startOfWeek);

        endOfWeek.setDate(startOfWeek.getDate() + 6);

        endOfWeek.setHours(23, 59, 59, 999);

        return billDate >= startOfWeek && billDate <= endOfWeek;
      }

      case 'Month':

        return (
          billDate.getMonth() === today.getMonth() &&
          billDate.getFullYear() === today.getFullYear()
        );

      case 'Year':

        return billDate.getFullYear() === today.getFullYear();

      default:

        return true;

    }

  });

  this.calculateStatistics();

}


  calculateStatistics(){

this.totalBills = this.filteredBills.length;

this.totalRevenue = this.filteredBills.reduce(

(sum,bill)=>sum+bill.total,

0

);

this.averageBill =

this.totalBills ?

this.totalRevenue/this.totalBills

:0;

this.highestBill =

this.filteredBills.length ?

Math.max(

...this.filteredBills.map(

b=>b.total

)

)

:0;

}

viewBill(bill: Bill) {

  this.billService.setCurrentBill(bill);

  this.router.navigate(['/user/bill']);

}

printBill(bill: Bill) {

  this.billService.setCurrentBill(bill);

  this.router.navigate(
    ['/user/bill'],
    {
      queryParams: {
        action: 'print'
      }
    }
  );

}

downloadPDF(bill: Bill) {

  this.billService.setCurrentBill(bill);

  this.router.navigate(
    ['/user/bill'],
    {
      queryParams: {
        action: 'pdf'
      }
    }
  );

}

deleteBill(invoiceNo:string){

if(confirm("Delete this bill?")){

this.billService.deleteBill(invoiceNo);

}

}

}