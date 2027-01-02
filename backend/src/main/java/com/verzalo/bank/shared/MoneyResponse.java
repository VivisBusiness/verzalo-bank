package com.verzalo.bank.shared;

import java.math.BigDecimal;

public record MoneyResponse(String amount, String currency) {

	public static MoneyResponse usd(BigDecimal amount) {
		return new MoneyResponse(amount.setScale(2).toPlainString(), "USD");
	}
}
