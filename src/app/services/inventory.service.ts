import { Injectable } from '@angular/core';
import { Inventory } from '../models/inventory.model';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {

  private storageKey = 'inventory';

  private defaultInventory: Inventory = {

    petrol: 10000,

    diesel: 8000,

    evSlots: 12,

    lowPetrol: 1000,

    lowDiesel: 800

  };

  getInventory(): Inventory {

    if (typeof window === 'undefined') {

      return this.defaultInventory;

    }

    const data = localStorage.getItem(this.storageKey);

    return data
      ? JSON.parse(data)
      : this.defaultInventory;

  }

  saveInventory(inventory: Inventory): void {

    if (typeof window === 'undefined') {

      return;

    }

    localStorage.setItem(

      this.storageKey,

      JSON.stringify(inventory)

    );

  }

  resetInventory(): Inventory {

    if (typeof window !== 'undefined') {

      localStorage.setItem(

        this.storageKey,

        JSON.stringify(this.defaultInventory)

      );

    }

    return this.defaultInventory;

  }

 reduceFuel(fuelType: string, quantity: number): void {

  const inventory = this.getInventory();

  switch (fuelType.toLowerCase()) {

    case 'petrol':

      inventory.petrol = Math.max(0, inventory.petrol - quantity);

      break;

    case 'diesel':

      inventory.diesel = Math.max(0, inventory.diesel - quantity);

      break;

  }

  this.saveInventory(inventory);

}
  

}