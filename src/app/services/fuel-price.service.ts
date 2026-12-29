import { Injectable } from '@angular/core';
import { FuelPrice } from '../models/fuel-price.model';

@Injectable({
  providedIn: 'root'
})
export class FuelPriceService {

  private storageKey = 'fuelPrices';

  private defaultPrices: FuelPrice = {
    petrol: 105,
    diesel: 92,
    ev: 18,
    air: 10,
    wash: 150
  };

  getPrices(): FuelPrice {

    if (typeof window === 'undefined') {
      return this.defaultPrices;
    }

    const data = localStorage.getItem(this.storageKey);

    if (data) {
      return JSON.parse(data);
    }

    return this.defaultPrices;
  }

  savePrices(prices: FuelPrice): void {

    if (typeof window === 'undefined') {
      return;
    }

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(prices)
    );
  }

  resetPrices(): FuelPrice {

    if (typeof window !== 'undefined') {

      localStorage.setItem(
        this.storageKey,
        JSON.stringify(this.defaultPrices)
      );

    }

    return this.defaultPrices;
  }

}