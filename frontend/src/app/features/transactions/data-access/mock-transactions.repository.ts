import { Injectable } from '@angular/core';
import { TransactionDto } from './transaction.dto';
import { TransactionsRepository } from './transactions.repository';

@Injectable()
export class MockTransactionsRepository implements TransactionsRepository {
  async getRecentTransactions(): Promise<TransactionDto[]> {
    await new Promise((resolve) => setTimeout(resolve, 140));
    return [
      {
        id: 'tx-1',
        description: 'Transferencia enviada a María López',
        dateLabel: '24 Nov',
        kind: 'transfer',
        amountMinorUnits: 25000,
        currency: 'USD',
      },
      {
        id: 'tx-2',
        description: 'Depósito recibido',
        dateLabel: '23 Nov · 09:15',
        kind: 'deposit',
        amountMinorUnits: 120000,
        currency: 'USD',
      },
      {
        id: 'tx-3',
        description: 'Pago de servicio · Luz',
        dateLabel: '22 Nov · 18:45',
        kind: 'payment',
        amountMinorUnits: 8990,
        currency: 'USD',
      },
    ];
  }
}
