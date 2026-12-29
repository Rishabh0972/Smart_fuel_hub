import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Settings } from '../models/settings.model';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {

  private storageKey = 'fuelHubSettings';

  private defaultSettings: Settings = {

    // Admin Details
    adminName: 'Admin',
    adminEmail: 'admin@fuelhub.com',
    adminPhone: '9876543210',


    // Pump Details
    pumpName: 'Smart Fuel Hub',
    pumpAddress: 'Jaipur, Rajasthan',
    gstNumber: '08ABCDE1234F1Z5',

    // System Settings
    gstPercent: 18,
    defaultDiscount: 0

  };

  private settingsSubject =
    new BehaviorSubject<Settings>(this.defaultSettings);

  settings$ = this.settingsSubject.asObservable();

  constructor() {

    this.loadSettings();

  }

  // ==========================
  // Load Settings
  // ==========================

  private loadSettings(): void {

    if (typeof window === 'undefined') {
      return;
    }

    const data = localStorage.getItem(this.storageKey);

    if (data) {

      this.settingsSubject.next(JSON.parse(data));

    } else {

      localStorage.setItem(
        this.storageKey,
        JSON.stringify(this.defaultSettings)
      );

      this.settingsSubject.next(this.defaultSettings);

    }

  }

  // ==========================
  // Get Settings
  // ==========================

  getSettings(): Settings {

    return this.settingsSubject.value;

  }

  // ==========================
  // Save Settings
  // ==========================

  saveSettings(settings: Settings): void {

    if (typeof window === 'undefined') {
      return;
    }

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(settings)
    );

    this.settingsSubject.next(settings);

  }

  // ==========================
  // Reset Settings
  // ==========================

  resetSettings(): void {

    if (typeof window === 'undefined') {
      return;
    }

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.defaultSettings)
    );

    this.settingsSubject.next(this.defaultSettings);

  }

}