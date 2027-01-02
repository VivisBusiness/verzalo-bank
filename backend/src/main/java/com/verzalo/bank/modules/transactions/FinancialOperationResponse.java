package com.verzalo.bank.modules.transactions;

import java.time.OffsetDateTime;

import com.verzalo.bank.shared.MoneyResponse;

public record FinancialOperationResponse(
		String id,
		String kind,
		String description,
		MoneyResponse amount,
		OffsetDateTime occurredAt) {
}
