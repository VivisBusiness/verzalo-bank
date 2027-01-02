package com.verzalo.bank.modules.transactions;

import java.time.LocalDate;
import java.util.List;

import com.verzalo.bank.core.security.BankPrincipal;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

	private final TransactionService transactionService;

	public TransactionController(TransactionService transactionService) {
		this.transactionService = transactionService;
	}

	@GetMapping("/recent")
	List<TransactionResponse> recent(
			@AuthenticationPrincipal BankPrincipal principal,
			@RequestParam(defaultValue = "5") int limit) {
		return transactionService.recent(principal, limit);
	}

	@GetMapping
	List<TransactionResponse> filter(
			@AuthenticationPrincipal BankPrincipal principal,
			@RequestParam(required = false) String query,
			@RequestParam(required = false) String kind,
			@RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
			@RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
		return transactionService.filter(principal, query, kind, from, to);
	}
}
