import { FinancialOperationModel } from '../models/financial-operation.model';
import { FinancialOperationDto } from './financial-operation.dto';

export function mapFinancialOperationDto(dto: FinancialOperationDto): FinancialOperationModel {
  return {
    id: dto.id,
    kind: dto.kind,
    description: dto.description,
    amount: { ...dto.amount },
    occurredAt: dto.occurredAt,
  };
}
