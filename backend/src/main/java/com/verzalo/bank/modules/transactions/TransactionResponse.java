package com.verzalo.bank.modules.transactions;

import java.time.OffsetDateTime;

import com.verzalo.bank.shared.MoneyResponse;

public record TransactionResponse(
		String id,
		String description,
		OffsetDateTime occurredAt,
		String kind,
		String direction,
		MoneyResponse amount) {

	static TransactionResponse from(BankTransaction transaction) {
		return new TransactionResponse(
				transaction.id().toString(),
				transaction.description(),
				transaction.occurredAt(),
				transaction.kind().toLowerCase().replace("_", ""),
				transaction.direction().toLowerCase(),
				MoneyResponse.usd(transaction.amount()));
	}
}
