package com.verzalo.bank.modules.accounts;

import java.math.BigDecimal;
import java.util.UUID;

public record BankAccount(
		UUID id,
		UUID userId,
		String name,
		String maskedNumber,
		String kind,
		BigDecimal balance,
		String currency) {
}
