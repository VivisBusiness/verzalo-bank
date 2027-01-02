import { Money } from '../../../shared/utils/money';

export interface FinancialOperationModel {
  id: string;
  kind: string;
  description: string;
  amount: Money;
  occurredAt: string;
}
