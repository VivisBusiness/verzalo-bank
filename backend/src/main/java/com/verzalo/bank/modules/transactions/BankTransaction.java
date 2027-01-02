package com.verzalo.bank.modules.transactions;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.UUID;

public record BankTransaction(
		UUID id,
		UUID accountId,
		String kind,
		String direction,
		BigDecimal amount,
		String description,
		OffsetDateTime occurredAt) {
}
