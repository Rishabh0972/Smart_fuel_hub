import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { BillService } from '../../services/bill-generator.service';
import { FuelPriceService } from '../../services/fuel-price.service';
import { InventoryService } from '../../services/inventory.service';


@Component({
  selector: 'app-fuel-calculator',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './fuel-calculator.html',
  styleUrl: './fuel-calculator.css'
})
export class FuelCalculatorComponent implements OnInit {

  vehicleNumber = '';

  customerName = '';

  fuelType = 'Petrol';

  quantity = 0;

  // Dynamic Prices
  petrolPrice = 105;

  dieselPrice = 92;

  evPrice = 18;

  price = 105;

  subtotal = 0;

  gst = 0;

  discount = 0;

  total = 0;

  constructor(
    private router: Router,
    private billService: BillService,
    private fuelPriceService: FuelPriceService,
    private inventoryService: InventoryService
  ) {}

  ngOnInit(): void {

    const prices = this.fuelPriceService.getPrices();

    this.petrolPrice = prices.petrol;

    this.dieselPrice = prices.diesel;

    this.evPrice = prices.ev;

    this.updatePrice();

  }

  updatePrice(): void {

  switch (this.fuelType) {

    case 'Petrol':
      this.price = this.petrolPrice;
      break;

    case 'Diesel':
      this.price = this.dieselPrice;
      break;

    case 'EV':
      this.price = this.evPrice;
      break;

  }

  this.calculate();

}

  calculate(): void {

    this.subtotal = this.quantity * this.price;

    this.gst = this.subtotal * 0.18;

    this.total = this.subtotal + this.gst - this.discount;

  }

  reset(): void {

    this.vehicleNumber = '';

    this.customerName = '';

    this.fuelType = 'Petrol';

    this.quantity = 0;

    this.price = this.petrolPrice;

    this.subtotal = 0;

    this.gst = 0;

    this.discount = 0;

    this.total = 0;

  }

  generateBill(): void {

    if (
      this.vehicleNumber.trim() === '' ||
      this.customerName.trim() === '' ||
      this.quantity <= 0
    ) {

      alert('Please fill all required fields');

      return;

    }

    this.calculate();

    const bill = {

      invoiceNo: 'INV-' + Math.floor(Math.random() * 100000),

      date: new Date().toLocaleDateString(),

      createdAt: new Date().toISOString(),

      time: new Date().toLocaleTimeString(),

      vehicleNumber: this.vehicleNumber,

      customerName: this.customerName,

      fuelType: this.fuelType,

      quantity: this.quantity,

      price: this.price,

      subtotal: this.subtotal,

      gst: this.gst,

      discount: this.discount,

      total: this.total,

      status: 'Completed'

    };

    this.billService.setBill(bill);

    this.router.navigate(['/user/bill'], {

      state: bill

    });

    this.inventoryService.reduceFuel(

    bill.fuelType,

    bill.quantity

);

  }

}