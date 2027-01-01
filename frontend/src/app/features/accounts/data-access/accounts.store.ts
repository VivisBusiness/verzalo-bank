import { inject, Injectable, signal } from '@angular/core';
import { AccountsSummaryModel, AccountModel } from '../models/account.model';
import { mapAccountsDashboardDto } from './account.mapper';
import { ACCOUNTS_REPOSITORY } from './accounts.repository';

export type AccountsState =
  | { status: 'loading'; summary: null; accounts: readonly AccountModel[] }
  | { status: 'success'; summary: AccountsSummaryModel; accounts: readonly AccountModel[] }
  | { status: 'empty'; summary: null; accounts: readonly AccountModel[] }
  | { status: 'error'; summary: null; accounts: readonly AccountModel[]; message: string };

@Injectable({ providedIn: 'root' })
export class AccountsStore {
  private readonly repository = inject(ACCOUNTS_REPOSITORY);
  readonly state = signal<AccountsState>({
    status: 'loading',
    summary: null,
    accounts: [],
  });

  async load(): Promise<void> {
    this.state.set({ status: 'loading', summary: null, accounts: [] });
    try {
      const dto = await this.repository.getAccountsDashboard();
      const model = mapAccountsDashboardDto(dto);
      if (model.accounts.length === 0) {
        this.state.set({ status: 'empty', summary: null, accounts: [] });
        return;
      }
      this.state.set({
        status: 'success',
        summary: model.summary,
        accounts: model.accounts,
      });
    } catch {
      this.state.set({
        status: 'error',
        summary: null,
        accounts: [],
        message: 'No pudimos cargar tus cuentas.',
      });
    }
  }
}
