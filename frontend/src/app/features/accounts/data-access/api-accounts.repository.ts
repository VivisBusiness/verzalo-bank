import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AccountsDashboardDto } from './account.dto';
import { AccountsRepository } from './accounts.repository';

@Injectable()
export class ApiAccountsRepository implements AccountsRepository {
  private readonly http = inject(HttpClient);

  getAccountsDashboard(): Promise<AccountsDashboardDto> {
    return firstValueFrom(this.http.get<AccountsDashboardDto>('/api/accounts'));
  }
}
