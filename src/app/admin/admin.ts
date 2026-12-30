import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';

import { SettingsService } from '../services/settings.service';
import { Settings } from '../models/settings.model';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class AdminComponent implements OnInit {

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

  isMobileMenuOpen = false;

  constructor(
    private router: Router,
    private settingsService: SettingsService
  ) {}

  ngOnInit(): void {

    this.settings = this.settingsService.getSettings();

    this.settingsService.settings$.subscribe(data => {

      this.settings = { ...data };

    });

  }

  toggleMobileMenu(): void {
  this.isMobileMenuOpen = !this.isMobileMenuOpen;
}

closeMobileMenu(): void {
  this.isMobileMenuOpen = false;
}

  logout(): void {

    const confirmLogout = confirm('Are you sure you want to logout?');

    if (confirmLogout) {

      this.router.navigate(['/']);

    }

  }

}