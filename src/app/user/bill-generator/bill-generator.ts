import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import jsPDF from 'jspdf';
import { BillService } from '../../services/bill-generator.service';

@Component({
  selector: 'app-bill-generator',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bill-generator.html',
  styleUrl: './bill-generator.css'
})
export class BillGeneratorComponent implements OnInit {

  invoiceNo = '';

  date = '';

  time = '';

  vehicleNumber = '';

  customerName = '';

  fuelType = '';

  quantity = 0;

  price = 0;

  subtotal = 0;

  gst = 0;

  discount = 0;

  total = 0;

  constructor(private billService: BillService,
    private route: ActivatedRoute
  ) {

  const state = history.state;

  if (state && state.invoiceNo) {

    this.loadBill(state);

  } else {

    const bill = this.billService.getCurrentBill();

    if (bill) {

      this.loadBill(bill);

    }

  }

}

loadBill(bill: any) {

  this.invoiceNo = bill.invoiceNo;

  this.date = bill.date;

  this.time = bill.time;

  this.vehicleNumber = bill.vehicleNumber;

  this.customerName = bill.customerName;

  this.fuelType = bill.fuelType;

  this.quantity = bill.quantity;

  this.price = bill.price;

  this.subtotal = bill.subtotal;

  this.gst = bill.gst;

  this.discount = bill.discount;

  this.total = bill.total;

}

ngOnInit(): void {

  // First check if the bill came from navigation state
  let bill = history.state;

  // If not, load it from BillService (used by View/Print/PDF)
  if (!bill || !bill.vehicleNumber) {
    bill = this.billService.getCurrentBill();
  }

  // Load bill data
  if (bill) {

    this.invoiceNo = bill.invoiceNo;
    this.date = bill.date;
    this.time = bill.time;

    this.vehicleNumber = bill.vehicleNumber;
    this.customerName = bill.customerName;
    this.fuelType = bill.fuelType;

    this.quantity = bill.quantity;
    this.price = bill.price;

    this.subtotal = bill.subtotal;
    this.gst = bill.gst;
    this.discount = bill.discount;
    this.total = bill.total;

  }

  // Check if page was opened for print or PDF
  this.route.queryParams.subscribe(params => {

    if (params['action'] === 'print') {

      setTimeout(() => {
        this.printBill();
      }, 500);

    }

    if (params['action'] === 'pdf') {

      setTimeout(() => {
        this.downloadPDF();
      }, 500);

    }

  });

}

  printBill() {

  setTimeout(() => {

    window.print();

  }, 300);

}

  downloadPDF(): void {

    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text('GOYAL FILLING STATION', 45, 20);

    doc.setFontSize(14);
    doc.text('Customer Invoice', 65, 30);

    doc.setFontSize(12);

    doc.text(`Invoice No : ${this.invoiceNo}`, 20, 50);
    doc.text(`Date : ${this.date}`, 20, 60);
    doc.text(`Time : ${this.time}`, 20, 70);

    doc.text(`Vehicle Number : ${this.vehicleNumber}`, 20, 90);
    doc.text(`Customer Name : ${this.customerName}`, 20, 100);
    doc.text(`Fuel Type : ${this.fuelType}`, 20, 110);
    doc.text(`Quantity : ${this.quantity} L`, 20, 120);
    doc.text(`Price/Litre : ₹${this.price}`, 20, 130);
    doc.text(`Subtotal : ₹${this.subtotal}`, 20, 140);
    doc.text(`GST : ₹${this.gst}`, 20, 150);
    doc.text(`Discount : ₹${this.discount}`, 20, 160);

    doc.setFontSize(16);
    doc.text(`Grand Total : ₹${this.total}`, 20, 180);

    doc.setFontSize(12);
    doc.text('Thank You For Visiting!', 55, 210);

    doc.save(`Invoice_${this.invoiceNo}.pdf`);

  }

}