package com.verzalo.bank.modules.accounts;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.OffsetDateTime;
import java.time.YearMonth;
import java.time.ZoneOffset;
import java.util.List;
import java.util.UUID;

import com.verzalo.bank.core.security.BankPrincipal;
import com.verzalo.bank.shared.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class AccountService {

	private final AccountRepository accountRepository;

	public AccountService(AccountRepository accountRepository) {
		this.accountRepository = accountRepository;
	}

	public AccountsDashboardResponse getDashboard(BankPrincipal principal) {
		List<BankAccount> accounts = accountRepository.findAllByUserId(principal.id());
		BigDecimal total = accountRepository.sumBalance(principal.id());

		OffsetDateTime now = OffsetDateTime.now(ZoneOffset.UTC);
		YearMonth currentMonth = YearMonth.from(now);
		OffsetDateTime currentMonthStart = currentMonth.atDay(1).atStartOfDay().atOffset(ZoneOffset.UTC);
		OffsetDateTime nextMonthStart = currentMonth.plusMonths(1)
				.atDay(1).atStartOfDay().atOffset(ZoneOffset.UTC);
		BigDecimal currentMonthActivity = accountRepository.netActivity(
				principal.id(), currentMonthStart, nextMonthStart);
		BigDecimal previousPeriodBalance = total.subtract(currentMonthActivity);
		int percentage = percentageChange(total, previousPeriodBalance);
		String direction = total.compareTo(previousPeriodBalance) >= 0 ? "up" : "down";

		return new AccountsDashboardResponse(
				new AccountsDashboardResponse.Summary(
						com.verzalo.bank.shared.MoneyResponse.usd(total),
						percentage,
						direction),
				accounts.stream().map(AccountResponse::from).toList());
	}

	public BankAccount requireOwnedAccount(UUID accountId, UUID userId, boolean lock) {
		return (lock
				? accountRepository.findByIdAndUserIdForUpdate(accountId, userId)
				: accountRepository.findByIdAndUserId(accountId, userId))
				.orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "No encontramos esa cuenta."));
	}

	public boolean debit(UUID accountId, UUID userId, BigDecimal amount) {
		return accountRepository.debit(accountId, userId, amount);
	}

	public void credit(UUID accountId, UUID userId, BigDecimal amount) {
		accountRepository.credit(accountId, userId, amount);
	}

	private static int percentageChange(BigDecimal current, BigDecimal previous) {
		if (previous.signum() == 0) {
			return 0;
		}
		BigDecimal difference = current.subtract(previous).abs();
		BigDecimal percentage = difference
				.multiply(BigDecimal.valueOf(100))
				.divide(previous.abs(), 0, RoundingMode.HALF_UP);
		return percentage.min(BigDecimal.valueOf(Integer.MAX_VALUE)).intValue();
	}
}
