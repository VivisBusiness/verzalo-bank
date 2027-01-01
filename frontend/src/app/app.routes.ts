import { Routes } from '@angular/router';
import {
  ACCOUNTS_REPOSITORY,
  AccountsStore,
  MockAccountsRepository,
} from './features/accounts/accounts';
import {
  MockTransactionsRepository,
  TRANSACTIONS_REPOSITORY,
  TransactionsStore,
} from './features/transactions/transactions';
import { FINANCIAL_SUMMARY_REPOSITORY } from './features/dashboard/data-access/financial-summary.repository';
import { MockFinancialSummaryRepository } from './features/dashboard/data-access/mock-financial-summary.repository';
import { DASHBOARD_WIDGETS_REPOSITORY } from './features/dashboard/data-access/dashboard-widgets.repository';
import { MockDashboardWidgetsRepository } from './features/dashboard/data-access/mock-dashboard-widgets.repository';
import { FinancialSummaryStore } from './features/dashboard/data-access/financial-summary.store';
import { DashboardWidgetsStore } from './features/dashboard/data-access/dashboard-widgets.store';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/feature/dashboard-page').then((module) => module.DashboardPage),
    providers: [
      AccountsStore,
      TransactionsStore,
      FinancialSummaryStore,
      DashboardWidgetsStore,
      { provide: ACCOUNTS_REPOSITORY, useClass: MockAccountsRepository },
      { provide: TRANSACTIONS_REPOSITORY, useClass: MockTransactionsRepository },
      {
        provide: FINANCIAL_SUMMARY_REPOSITORY,
        useClass: MockFinancialSummaryRepository,
      },
      {
        provide: DASHBOARD_WIDGETS_REPOSITORY,
        useClass: MockDashboardWidgetsRepository,
      },
    ],
  },
  {
    path: 'accounts',
    loadComponent: () =>
      import('./shared/ui/feature-placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { title: 'Mis cuentas' },
  },
  {
    path: 'transfers',
    loadComponent: () =>
      import('./shared/ui/feature-placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { title: 'Transferencias' },
  },
  {
    path: 'beneficiaries',
    loadComponent: () =>
      import('./shared/ui/feature-placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { title: 'Beneficiarios' },
  },
  {
    path: 'movements',
    loadComponent: () =>
      import('./shared/ui/feature-placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { title: 'Movimientos' },
  },
  {
    path: 'payments',
    loadComponent: () =>
      import('./shared/ui/feature-placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { title: 'Pagos y servicios' },
  },
  {
    path: 'notifications',
    loadComponent: () =>
      import('./shared/ui/feature-placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { title: 'Notificaciones' },
  },
  {
    path: 'security',
    loadComponent: () =>
      import('./shared/ui/feature-placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { title: 'Seguridad' },
  },
  {
    path: 'help',
    loadComponent: () =>
      import('./shared/ui/feature-placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { title: 'Ayuda' },
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./shared/ui/feature-placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { title: 'Configuración' },
  },
  { path: '**', redirectTo: 'dashboard' },
];
