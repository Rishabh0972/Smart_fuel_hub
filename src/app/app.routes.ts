import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    loadComponent: () =>
      import('./login/login').then(m => m.LoginComponent)
  },

  {
  path: 'admin',
  loadComponent: () =>
    import('./admin/admin').then(m => m.AdminComponent),

  children: [

    {
      path: '',
      redirectTo: 'dashboard',
      pathMatch: 'full'
    },

    {
      path: 'dashboard',
      loadComponent: () =>
        import('./admin/dashboard/dashboard').then(m => m.DashboardComponent)
    },

    {
      path: 'fuel-prices',
      loadComponent: () =>
        import('./admin/fuel-prices/fuel-prices').then(m => m.FuelPricesComponent)
    },

    {
      path: 'inventory',
      loadComponent: () =>
        import('./admin/inventory/inventory').then(m => m.InventoryComponent)
    },

    {
      path: 'users',
      loadComponent: () =>
        import('./admin/users/users').then(m => m.UsersComponent)
    },

    {
      path: 'settings',
      loadComponent: () =>
        import('./admin/settings/settings').then(m => m.SettingsComponent)
    },

    {
      path: 'activity-logs',
      loadComponent: () =>
        import('./admin/activity-logs/activity-logs').then(m => m.ActivityLogsComponent)
    },

    {
      path: 'backup',
      loadComponent: () =>
        import('./admin/backup/backup').then(m => m.BackupComponent)
    }

  ]
},
  {
    path: 'user',
    loadComponent: () =>
      import('./user/user').then(m => m.UserComponent),

    children: [

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },

      {
        path: 'dashboard',
        loadComponent: () =>
          import('./user/dashboard/dashboard').then(m => m.DashboardComponent)
      },

      {
        path: 'fuel',
        loadComponent: () =>
          import('./user/fuel-calculator/fuel-calculator').then(m => m.FuelCalculatorComponent)
      },

      {
  path: 'bill-history',
  loadComponent: () =>
    import('./user/bill-history/bill-history').then(m => m.BillHistoryComponent)
},

      {
        path: 'bill',
        loadComponent: () =>
          import('./user/bill-generator/bill-generator').then(m => m.BillGeneratorComponent)
      },

      {
        path: 'settings',
        loadComponent: () =>
          import('./user/settings/settings').then(m => m.SettingsComponent)
      }

    ]
  },

  {
    path: '**',
    redirectTo: ''
  }

];