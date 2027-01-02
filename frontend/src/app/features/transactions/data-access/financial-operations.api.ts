import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import {
  FinancialOperationDto,
  PaymentRequest,
  TopUpRequest,
  TransferRequest,
} from './financial-operation.dto';

@Injectable()
export class FinancialOperationsApi {
  private readonly http = inject(HttpClient);

  transfer(request: TransferRequest): Promise<FinancialOperationDto> {
    return firstValueFrom(this.http.post<FinancialOperationDto>('/api/transfers', request));
  }

  pay(request: PaymentRequest): Promise<FinancialOperationDto> {
    return firstValueFrom(this.http.post<FinancialOperationDto>('/api/payments', request));
  }

  topUp(request: TopUpRequest): Promise<FinancialOperationDto> {
    return firstValueFrom(this.http.post<FinancialOperationDto>('/api/topups', request));
  }
}
