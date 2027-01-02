import { MoneyDto } from '../../../shared/data-access/money.dto';

export interface TransferRequest {
  accountId: string;
  beneficiaryId: string;
  amount: string;
}

export interface PaymentRequest {
  accountId: string;
  serviceName: string;
  reference: string;
  amount: string;
}

export interface TopUpRequest {
  accountId: string;
  carrier: string;
  phone: string;
  amount: string;
}

export interface FinancialOperationDto {
  id: string;
  kind: string;
  description: string;
  amount: MoneyDto;
  occurredAt: string;
}
