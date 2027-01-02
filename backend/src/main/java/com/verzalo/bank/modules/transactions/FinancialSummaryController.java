package com.verzalo.bank.modules.transactions;

import com.verzalo.bank.core.security.BankPrincipal;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard/summary")
public class FinancialSummaryController {

	private final FinancialSummaryService financialSummaryService;

	public FinancialSummaryController(FinancialSummaryService financialSummaryService) {
		this.financialSummaryService = financialSummaryService;
	}

	@GetMapping
	FinancialSummaryResponse getSummary(
			@AuthenticationPrincipal BankPrincipal principal,
			@RequestParam(defaultValue = "30d") String period) {
		return financialSummaryService.getSummary(principal, period);
	}
}
