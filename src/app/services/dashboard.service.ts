import { Injectable } from '@angular/core';
import { DashboardCard, QuickAction } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  getCards(): DashboardCard[]{

    return [

      {
        title:'Today Revenue',
        value:'₹1,45,250',
        icon:'payments',
        color:'#2563EB',
        growth:'+12%'
      },

      {
        title:'Fuel Sold',
        value:'4520 L',
        icon:'local_gas_station',
        color:'#16A34A',
        growth:'+6%'
      },

      {
        title:'Customers',
        value:'385',
        icon:'groups',
        color:'#EA580C',
        growth:'+18%'
      },

      {
        title:'Inventory',
        value:'85%',
        icon:'inventory',
        color:'#7C3AED',
        growth:'Normal'
      }

    ];

  }

  getQuickActions(): QuickAction[]{

    return [

  {
    title: 'Generate Bill',
    icon: 'receipt_long',
    route: '/user/bill'
  },

  {
    title: 'Fuel Calculator',
    icon: 'local_gas_station',
    route: '/user/fuel'
  },

  {
    title: 'Bill History',
    icon: 'history',
    route: '/user/bill-history'
  },

  {
    title: 'Settings',
    icon: 'settings',
    route: '/user/settings'
  }

];

  }

}