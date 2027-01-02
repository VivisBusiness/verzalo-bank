import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import {
  FinancialOperationDto,
  PaymentRequest,
  TopUpRequest,
  TransferRequest,
} from './financial-operation.dto';
import { FinancialOperationsApi } from './financial-operations.api';
import { getApiErrorMessage } from '../../../shared/utils/api-error';
import { FinancialOperationModel } from '../models/financial-operation.model';
import { mapFinancialOperationDto } from './financial-operation.mapper';

@Injectable()
export class FinancialOperationsStore {
  private readonly api = inject(FinancialOperationsApi);
  readonly busy = signal(false);
  readonly result = signal<FinancialOperationModel | null>(null);
  readonly error = signal('');

  async transfer(request: TransferRequest): Promise<boolean> {
    return this.execute(() => this.api.transfer(request));
  }

  async pay(request: PaymentRequest): Promise<boolean> {
    return this.execute(() => this.api.pay(request));
  }

  async topUp(request: TopUpRequest): Promise<boolean> {
    return this.execute(() => this.api.topUp(request));
  }

  clear(): void {
    this.error.set('');
    this.result.set(null);
  }

  private async execute(
    action: () => Promise<FinancialOperationDto>,
  ): Promise<boolean> {
    this.busy.set(true);
    this.error.set('');
    this.result.set(null);
    try {
      this.result.set(mapFinancialOperationDto(await action()));
      return true;
    } catch (error: unknown) {
      this.error.set(
        error instanceof HttpErrorResponse && error.status === 403
          ? 'Regístrese para probar esta función'
          : getApiErrorMessage(
              error,
              'No se pudo completar la operación. Revisa los datos y tu saldo disponible.',
            ),
      );
      return false;
    } finally {
      this.busy.set(false);
    }
  }
}
