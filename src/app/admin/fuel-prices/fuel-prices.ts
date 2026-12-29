import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { FuelPrice } from '../../models/fuel-price.model';
import { FuelPriceService } from '../../services/fuel-price.service';

@Component({
  selector: 'app-fuel-prices',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './fuel-prices.html',
  styleUrl: './fuel-prices.css'
})
export class FuelPricesComponent implements OnInit {

  prices: FuelPrice = {

    petrol: 0,
    diesel: 0,
    ev: 0,
    air: 0,
    wash: 0

  };

  constructor(
    private fuelService: FuelPriceService
  ) {}

  ngOnInit(): void {

    this.loadPrices();

  }

  loadPrices(): void {

    this.prices = this.fuelService.getPrices();

  }

  savePrices(): void {

    this.fuelService.savePrices(this.prices);

    alert('Fuel prices updated successfully.');

  }

  resetPrices(): void {

    if(confirm('Reset all prices to default?')){

      this.prices = this.fuelService.resetPrices();

    }

  }

}