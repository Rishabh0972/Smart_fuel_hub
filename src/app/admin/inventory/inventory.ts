import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Inventory } from '../../models/inventory.model';
import { InventoryService } from '../../services/inventory.service';
import { FuelPriceService } from '../../services/fuel-price.service';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './inventory.html',
  styleUrl: './inventory.css'
})
export class InventoryComponent implements OnInit {

  inventory!: Inventory;

  petrolValue = 0;

  dieselValue = 0;

  totalValue = 0;

  lastUpdated = new Date();

  constructor(
    private inventoryService: InventoryService,
    private fuelPriceService: FuelPriceService
  ) {}

  ngOnInit(): void {

    this.loadInventory();

  }

  loadInventory(): void {

    this.inventory = this.inventoryService.getInventory();

    this.calculateInventoryValue();

  }

  calculateInventoryValue(): void {

    const prices = this.fuelPriceService.getPrices();

    this.petrolValue =
      this.inventory.petrol * prices.petrol;

    this.dieselValue =
      this.inventory.diesel * prices.diesel;

    this.totalValue =
      this.petrolValue + this.dieselValue;

    this.lastUpdated = new Date();

  }

  saveInventory(): void {

    this.inventoryService.saveInventory(this.inventory);

    this.calculateInventoryValue();

    alert('Inventory updated successfully.');

  }

  resetInventory(): void {

    if(confirm('Reset inventory?')){

      this.inventory =
        this.inventoryService.resetInventory();

      this.calculateInventoryValue();

    }

  }

  getPetrolPercentage(): number {

    return Math.min(
      (this.inventory.petrol / 10000) * 100,
      100
    );

  }

  getDieselPercentage(): number {

    return Math.min(
      (this.inventory.diesel / 8000) * 100,
      100
    );

  }

  getInventoryHealth(): number {

    return Math.round(

      (
        this.getPetrolPercentage() +
        this.getDieselPercentage()

      ) / 2

    );

  }

  petrolStatus(): string {

    if(this.inventory.petrol <= this.inventory.lowPetrol){

      return 'Critical';

    }

    return 'Normal';

  }

  dieselStatus(): string {

    if(this.inventory.diesel <= this.inventory.lowDiesel){

      return 'Critical';

    }

    return 'Normal';

  }

  addPetrolStock(): void {

  if (!this.inventory.addPetrol || this.inventory.addPetrol <= 0) {
    return;
  }

  this.inventory.petrol += this.inventory.addPetrol;

  if (this.inventory.petrol > 10000) {
    this.inventory.petrol = 10000;
  }

  this.inventory.addPetrol = 0;

  this.calculateInventoryValue();

}

removePetrolStock(): void {

  if (!this.inventory.removePetrol || this.inventory.removePetrol <= 0) {
    return;
  }

  this.inventory.petrol -= this.inventory.removePetrol;

  if (this.inventory.petrol < 0) {
    this.inventory.petrol = 0;
  }

  this.inventory.removePetrol = 0;

  this.calculateInventoryValue();

}

addDieselStock(): void {

  if (!this.inventory.addDiesel || this.inventory.addDiesel <= 0) {
    return;
  }

  this.inventory.diesel += this.inventory.addDiesel;

  if (this.inventory.diesel > 8000) {
    this.inventory.diesel = 8000;
  }

  this.inventory.addDiesel = 0;

  this.calculateInventoryValue();

}

removeDieselStock(): void {

  if (!this.inventory.removeDiesel || this.inventory.removeDiesel <= 0) {
    return;
  }

  this.inventory.diesel -= this.inventory.removeDiesel;

  if (this.inventory.diesel < 0) {
    this.inventory.diesel = 0;
  }

  this.inventory.removeDiesel = 0;

  this.calculateInventoryValue();

}

}