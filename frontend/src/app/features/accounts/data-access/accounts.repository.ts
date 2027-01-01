import { InjectionToken } from '@angular/core';
import { AccountsDashboardDto } from './account.dto';

export interface AccountsRepository {
  getAccountsDashboard(): Promise<AccountsDashboardDto>;
}

export const ACCOUNTS_REPOSITORY = new InjectionToken<AccountsRepository>('ACCOUNTS_REPOSITORY');
