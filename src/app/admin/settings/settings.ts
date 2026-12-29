import { Component,  OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Settings } from '../../models/settings.model';
import { FuelPrice } from '../../models/fuel-price.model';

import { SettingsService } from '../../services/settings.service';
import { FuelPriceService } from '../../services/fuel-price.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './settings.html',
  styleUrls: ['./settings.css']
})
export class SettingsComponent implements OnInit {

  settings: Settings = {
    adminName: '',
    adminEmail: '',
    adminPhone: '',

    pumpName: '',
    pumpAddress: '',
    gstNumber: '',

    gstPercent: 18,
    defaultDiscount: 0
  };

  fuelPrices: FuelPrice = {
    petrol: 0,
    diesel: 0,
    ev: 0,
    air: 0,
    wash: 0
  };

  // Toast
  showToast = false;
  toastMessage = '';
  toastType = 'success';

  constructor(
    private settingsService: SettingsService,
    private fuelPriceService: FuelPriceService
  ) { }

  ngOnInit(): void {

    this.loadSettings();
    this.loadFuelPrices();

  }

  // ============================
  // Load Settings
  // ============================

  loadSettings(): void {

    this.settings = {
      ...this.settingsService.getSettings()
    };

  }

  // ============================
  // Load Fuel Prices
  // ============================

  loadFuelPrices(): void {

    this.fuelPrices =
      this.fuelPriceService.getPrices();

  }

  // ============================
  // Save All Settings
  // ============================

  saveSettings(): void {

    this.settingsService.saveSettings(this.settings);

    this.fuelPriceService.savePrices(
      this.fuelPrices
    );

    this.showToastMessage(
      'Settings saved successfully.',
      'success'
    );

  }

  // ============================
  // Reset
  // ============================

  resetSettings(): void {

    if (!confirm('Reset all settings?')) {
      return;
    }

    this.settingsService.resetSettings();

    this.fuelPrices =
      this.fuelPriceService.resetPrices();

    this.loadSettings();

    this.showToastMessage(
      'Settings reset successfully.',
      'success'
    );

  }

  // ============================
  // Toast
  // ============================

  showToastMessage(
    message: string,
    type: string
  ): void {

    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;

    setTimeout(() => {

      this.showToast = false;

    }, 3000);

  }

}