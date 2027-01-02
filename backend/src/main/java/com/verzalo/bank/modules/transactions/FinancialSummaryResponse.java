package com.verzalo.bank.modules.transactions;

import java.util.List;

import com.verzalo.bank.shared.MoneyResponse;

public record FinancialSummaryResponse(
		String period,
		MoneyResponse income,
		MoneyResponse expenses,
		MoneyResponse netBalance,
		List<BalancePoint> points) {

	public record BalancePoint(String date, MoneyResponse balance) {
	}
}
