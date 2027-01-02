package com.verzalo.bank.modules.accounts;

import java.util.List;

import com.verzalo.bank.shared.MoneyResponse;

public record AccountsDashboardResponse(
		Summary summary,
		List<AccountResponse> accounts) {

	public record Summary(
			MoneyResponse totalBalance,
			int changePercentage,
			String changeDirection) {
	}
}
