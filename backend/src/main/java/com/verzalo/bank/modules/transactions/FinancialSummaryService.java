package com.verzalo.bank.modules.transactions;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import com.verzalo.bank.core.security.BankPrincipal;
import com.verzalo.bank.modules.accounts.AccountRepository;
import com.verzalo.bank.shared.ApiException;
import com.verzalo.bank.shared.MoneyResponse;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class FinancialSummaryService {

	private final FinancialSummaryRepository summaryRepository;
	private final AccountRepository accountRepository;

	public FinancialSummaryService(
			FinancialSummaryRepository summaryRepository,
			AccountRepository accountRepository) {
		this.summaryRepository = summaryRepository;
		this.accountRepository = accountRepository;
	}

	public FinancialSummaryResponse getSummary(BankPrincipal principal, String requestedPeriod) {
		int days = switch (requestedPeriod) {
			case "7d" -> 7;
			case "30d" -> 30;
			case "90d" -> 90;
			default -> throw new ApiException(HttpStatus.BAD_REQUEST, "El período solicitado no es válido.");
		};

		LocalDate today = LocalDate.now(ZoneOffset.UTC);
		LocalDate start = today.minusDays(days - 1L);
		LocalDate before = today.plusDays(1);
		FinancialSummaryRepository.Totals totals =
				summaryRepository.totals(principal.id(), start, before);
		Map<LocalDate, BigDecimal> dailyActivity =
				summaryRepository.dailyNetActivity(principal.id(), start, before);

		BigDecimal currentBalance = accountRepository.sumBalance(principal.id());
		BigDecimal periodNet = dailyActivity.values().stream()
				.reduce(BigDecimal.ZERO, BigDecimal::add);
		BigDecimal balance = currentBalance.subtract(periodNet);
		int interval = Math.max(1, (days + 13) / 14);
		List<FinancialSummaryResponse.BalancePoint> points = new ArrayList<>();
		for (LocalDate date = start; !date.isAfter(today); date = date.plusDays(1)) {
			balance = balance.add(dailyActivity.getOrDefault(date, BigDecimal.ZERO));
			if (date.equals(start) || date.equals(today)
					|| java.time.temporal.ChronoUnit.DAYS.between(start, date) % interval == 0) {
				points.add(new FinancialSummaryResponse.BalancePoint(
						date.toString(), MoneyResponse.usd(balance)));
			}
		}

		return new FinancialSummaryResponse(
				requestedPeriod,
				MoneyResponse.usd(totals.income()),
				MoneyResponse.usd(totals.expenses()),
				MoneyResponse.usd(totals.income().subtract(totals.expenses())),
				points);
	}
}
