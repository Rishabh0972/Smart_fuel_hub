import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { AdminDashboardService } from '../../services/admin-dashboard.service';
import { Bill } from '../../models/bill.model';

import { BaseChartDirective } from 'ng2-charts';
import {
  ChartConfiguration,
  ChartData,
  ChartType
} from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    BaseChartDirective
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  // ===========================
  // Main Dashboard Cards
  // ===========================

  totalRevenue = 0;
  totalBills = 0;
  totalCustomers = 0;
  totalFuelSold = 0;

  // ===========================
  // Analytics Cards
  // ===========================

  todayRevenue = 0;
  todayBills = 0;
  averageBill = 0;
  highestBill = 0;
  lowestBill = 0;

  recentBills: Bill[] = [];

  today = new Date();

  constructor(
    private dashboardService: AdminDashboardService,
    private router: Router
  ) {}

  // ===========================
  // Revenue Chart
  // ===========================

  revenueChartType: ChartType = 'line';

  revenueChartData: ChartData<'line'> = {
    labels: [],
    datasets: [
      {
        label: 'Revenue',
        data: [],
        tension: 0.4,
        fill: true
      }
    ]
  };

  revenueChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    }
  };

  // ===========================
  // Fuel Distribution
  // ===========================

  fuelChartType: ChartType = 'doughnut';

  fuelChartData: ChartData<'doughnut'> = {
    labels: ['Petrol', 'Diesel', 'EV'],
    datasets: [
      {
        data: [0, 0, 0]
      }
    ]
  };

  // ===========================
  // Fuel Sales
  // ===========================

  salesChartType: ChartType = 'bar';

  salesChartData: ChartData<'bar'> = {
    labels: ['Petrol', 'Diesel', 'EV'],
    datasets: [
      {
        label: 'Fuel Sold (L)',
        data: [0, 0, 0]
      }
    ]
  };

  salesChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    }
  };

  // ===========================
  // Init
  // ===========================

  ngOnInit(): void {

    this.loadDashboard();

    // Live Updates
    this.dashboardService.history$.subscribe(() => {

      this.loadDashboard();

    });

  }

  // ===========================
  // Dashboard
  // ===========================

  loadDashboard(): void {

    // Main Cards

    this.totalRevenue =
      this.dashboardService.getTotalRevenue();

    this.totalBills =
      this.dashboardService.getTotalBills();

    this.totalCustomers =
      this.dashboardService.getTotalCustomers();

    this.totalFuelSold =
      this.dashboardService.getTotalFuelSold();

    // Analytics

    this.todayRevenue =
      this.dashboardService.getTodayRevenue();

    this.todayBills =
      this.dashboardService.getTodayBills().length;

    this.averageBill =
      this.dashboardService.getAverageBill();

    this.highestBill =
      this.dashboardService.getHighestBill();

    this.lowestBill =
      this.dashboardService.getLowestBill();

    // Recent Bills

    this.recentBills =
      this.dashboardService.getRecentBills();

    const bills =
      this.dashboardService.getBills();

    this.updateRevenueChart(bills);

    this.updateFuelDistributionChart(bills);

    this.updateFuelSalesChart(bills);

  }

  // ===========================
  // Revenue Chart
  // ===========================

  private updateRevenueChart(bills: Bill[]): void {

    const revenueMap = new Map<string, number>();

    bills.forEach(bill => {

      const day = bill.date;

      revenueMap.set(

        day,

        (revenueMap.get(day) || 0) + bill.total

      );

    });

    this.revenueChartData = {

      labels: [...revenueMap.keys()],

      datasets: [

        {

          label: 'Revenue',

          data: [...revenueMap.values()],

          tension: 0.4,

          fill: true

        }

      ]

    };

  }

  // ===========================
  // Fuel Distribution
  // ===========================

  private updateFuelDistributionChart(bills: Bill[]): void {

    let petrol = 0;
    let diesel = 0;
    let ev = 0;

    bills.forEach(bill => {

      switch (bill.fuelType.toLowerCase()) {

        case 'petrol':
          petrol += bill.quantity;
          break;

        case 'diesel':
          diesel += bill.quantity;
          break;

        default:
          ev += bill.quantity;
          break;

      }

    });

    this.fuelChartData = {

      labels: ['Petrol', 'Diesel', 'EV'],

      datasets: [

        {

          data: [petrol, diesel, ev]

        }

      ]

    };

  }

  // ===========================
  // Fuel Sales
  // ===========================

  private updateFuelSalesChart(bills: Bill[]): void {

    let petrol = 0;
    let diesel = 0;
    let ev = 0;

    bills.forEach(bill => {

      switch (bill.fuelType.toLowerCase()) {

        case 'petrol':
          petrol += bill.quantity;
          break;

        case 'diesel':
          diesel += bill.quantity;
          break;

        default:
          ev += bill.quantity;
          break;

      }

    });

    this.salesChartData = {

      labels: ['Petrol', 'Diesel', 'EV'],

      datasets: [

        {

          label: 'Fuel Sold (L)',

          data: [petrol, diesel, ev]

        }

      ]

    };

  }

  // ===========================
  // Navigation
  // ===========================

  goto(route: string): void {

    this.router.navigate([route]);

  }

}