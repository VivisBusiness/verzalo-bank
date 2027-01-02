import { Routes } from '@angular/router';
import { adminGuard, authGuard, guestGuard } from './core/auth/auth.guard';
import { ACCOUNTS_REPOSITORY } from './features/accounts/data-access/accounts.repository';
import { ApiAccountsRepository } from './features/accounts/data-access/api-accounts.repository';
import { AccountsStore } from './features/accounts/data-access/accounts.store';
import { TRANSACTIONS_REPOSITORY } from './features/transactions/data-access/transactions.repository';
import { ApiTransactionsRepository } from './features/transactions/data-access/api-transactions.repository';
import { TransactionsStore } from './features/transactions/data-access/transactions.store';
import { FINANCIAL_SUMMARY_REPOSITORY } from './features/dashboard/data-access/financial-summary.repository';
import { ApiFinancialSummaryRepository } from './features/dashboard/data-access/api-financial-summary.repository';
import { DASHBOARD_WIDGETS_REPOSITORY } from './features/dashboard/data-access/dashboard-widgets.repository';
import { ApiDashboardWidgetsRepository } from './features/dashboard/data-access/api-dashboard-widgets.repository';
import { FinancialSummaryStore } from './features/dashboard/data-access/financial-summary.store';
import { DashboardWidgetsStore } from './features/dashboard/data-access/dashboard-widgets.store';
import { AppShell } from './layout/app-shell/app-shell';
import { BENEFICIARIES_REPOSITORY } from './features/beneficiaries/data-access/beneficiaries.repository';
import { ApiBeneficiariesRepository } from './features/beneficiaries/data-access/api-beneficiaries.repository';
import { BeneficiariesStore } from './features/beneficiaries/data-access/beneficiaries.store';
import { FinancialOperationsApi } from './features/transactions/data-access/financial-operations.api';
import { FinancialOperationsStore } from './features/transactions/data-access/financial-operations.store';
import { ProfileApi } from './features/profile/data-access/profile.api';
import { ProfileStore } from './features/profile/data-access/profile.store';

const placeholderRoutes: Routes = [
  { path: 'help', title: 'Ayuda' },
].map(({ path, title }) => ({
  path,
  loadComponent: () =>
    import('./shared/ui/feature-placeholder/feature-placeholder').then(
      (module) => module.FeaturePlaceholder,
    ),
  data: { title },
}));

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/auth/feature/auth-page').then((module) => module.AuthPage),
  },
  {
    path: 'register',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/auth/feature/auth-page').then((module) => module.AuthPage),
  },
  {
    path: '',
    component: AppShell,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/feature/dashboard-page').then(
            (module) => module.DashboardPage,
          ),
        providers: [
          AccountsStore,
          TransactionsStore,
          FinancialSummaryStore,
          DashboardWidgetsStore,
          { provide: ACCOUNTS_REPOSITORY, useClass: ApiAccountsRepository },
          { provide: TRANSACTIONS_REPOSITORY, useClass: ApiTransactionsRepository },
          { provide: FINANCIAL_SUMMARY_REPOSITORY, useClass: ApiFinancialSummaryRepository },
          { provide: DASHBOARD_WIDGETS_REPOSITORY, useClass: ApiDashboardWidgetsRepository },
        ],
      },
      {
        path: 'accounts',
        loadComponent: () =>
          import('./features/accounts/feature/accounts-page').then(
            (module) => module.AccountsPage,
          ),
        providers: [
          AccountsStore,
          { provide: ACCOUNTS_REPOSITORY, useClass: ApiAccountsRepository },
        ],
      },
      {
        path: 'movements',
        loadComponent: () =>
          import('./features/transactions/feature/movements-page').then(
            (module) => module.MovementsPage,
          ),
        providers: [
          TransactionsStore,
          { provide: TRANSACTIONS_REPOSITORY, useClass: ApiTransactionsRepository },
        ],
      },
      {
        path: 'beneficiaries',
        loadComponent: () =>
          import('./features/beneficiaries/feature/beneficiaries-page').then(
            (module) => module.BeneficiariesPage,
          ),
        providers: [
          BeneficiariesStore,
          { provide: BENEFICIARIES_REPOSITORY, useClass: ApiBeneficiariesRepository },
        ],
      },
      {
        path: 'transfers',
        loadComponent: () =>
          import('./features/transactions/feature/transfer-page').then(
            (module) => module.TransferPage,
          ),
        providers: [
          AccountsStore,
          { provide: ACCOUNTS_REPOSITORY, useClass: ApiAccountsRepository },
          BeneficiariesStore,
          { provide: BENEFICIARIES_REPOSITORY, useClass: ApiBeneficiariesRepository },
          FinancialOperationsApi,
          FinancialOperationsStore,
        ],
      },
      {
        path: 'payments',
        loadComponent: () =>
          import('./features/transactions/feature/payments-page').then(
            (module) => module.PaymentsPage,
          ),
        providers: [
          AccountsStore,
          { provide: ACCOUNTS_REPOSITORY, useClass: ApiAccountsRepository },
          FinancialOperationsApi,
          FinancialOperationsStore,
        ],
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./features/notifications/feature/notifications-page').then(
            (module) => module.NotificationsPage,
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/profile/feature/profile-page').then(
            (module) => module.ProfilePage,
          ),
        providers: [ProfileApi, ProfileStore],
      },
      {
        path: 'security',
        loadComponent: () =>
          import('./features/profile/feature/security-page').then(
            (module) => module.SecurityPage,
          ),
        providers: [ProfileApi, ProfileStore],
      },
      {
        path: 'admin',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./shared/ui/feature-placeholder/feature-placeholder').then(
            (module) => module.FeaturePlaceholder,
          ),
        data: { title: 'Administración' },
      },
      ...placeholderRoutes,
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
