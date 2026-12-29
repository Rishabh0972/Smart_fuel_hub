import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { DashboardService } from '../../services/dashboard.service';
import { DashboardCard, QuickAction } from '../../models/dashboard.model';
import { BillService } from '../../services/bill-generator.service';
import { Bill } from '../../models/bill.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule,BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {

  cards: DashboardCard[] = [];
  actions: QuickAction[] = [];

  constructor(
    private dashboardService: DashboardService,
    private billService: BillService,
    private router: Router
  ) {

    this.cards = this.dashboardService.getCards();
    this.actions = this.dashboardService.getQuickActions();
    this.loadRevenueChart();

  }

  loadRevenueChart() {

  const bills = this.billService.getBills();

  const monthlyRevenue = [0,0,0,0,0,0,0,0,0,0,0,0];

  bills.forEach(bill => {

    const date = new Date(bill.createdAt);

    const month = date.getMonth();

    monthlyRevenue[month] += bill.total;

  });

  this.lineChartData = {

    labels: [

      'Jan','Feb','Mar','Apr','May','Jun',

      'Jul','Aug','Sep','Oct','Nov','Dec'

    ],

    datasets: [

      {

        label:'Revenue',

        data: monthlyRevenue,

        fill:true,

        tension:.4,

      }

    ]

  };

}

  public lineChartData: ChartConfiguration<'line'>['data'] = {
  labels: [],
  datasets: []
};

// Line chart data

public lineChartOptions: ChartConfiguration<'line'>['options'] = {

responsive:true,

plugins:{
legend:{
display:true
}
}

};

  goto(route: string) {
    this.router.navigate([route]);
  }

}