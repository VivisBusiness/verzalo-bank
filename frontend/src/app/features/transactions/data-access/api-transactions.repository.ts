import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { TransactionDto, TransactionFilter } from './transaction.dto';
import { TransactionsRepository } from './transactions.repository';

@Injectable()
export class ApiTransactionsRepository implements TransactionsRepository {
  private readonly http = inject(HttpClient);

  getRecentTransactions(limit = 5): Promise<TransactionDto[]> {
    const params = new HttpParams().set('limit', limit);
    return firstValueFrom(
      this.http.get<TransactionDto[]>('/api/transactions/recent', { params }),
    );
  }

  getTransactions(filter: TransactionFilter): Promise<TransactionDto[]> {
    let params = new HttpParams();
    if (filter.query.trim()) params = params.set('query', filter.query.trim());
    if (filter.kind) {
      const kind = filter.kind === 'topup' ? 'TOP_UP' : filter.kind.toUpperCase();
      params = params.set('kind', kind);
    }
    if (filter.from) params = params.set('from', filter.from);
    if (filter.to) params = params.set('to', filter.to);
    return firstValueFrom(this.http.get<TransactionDto[]>('/api/transactions', { params }));
  }
}
