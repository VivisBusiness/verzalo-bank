package com.verzalo.bank.modules.accounts;

import com.verzalo.bank.shared.MoneyResponse;

public record AccountResponse(
		String id,
		String name,
		String maskedNumber,
		String kind,
		MoneyResponse balance) {

	static AccountResponse from(BankAccount account) {
		return new AccountResponse(
				account.id().toString(),
				account.name(),
				account.maskedNumber(),
				account.kind().toLowerCase(),
				MoneyResponse.usd(account.balance()));
	}
}
