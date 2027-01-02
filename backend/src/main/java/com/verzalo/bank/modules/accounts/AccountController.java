package com.verzalo.bank.modules.accounts;

import com.verzalo.bank.core.security.BankPrincipal;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

	private final AccountService accountService;

	public AccountController(AccountService accountService) {
		this.accountService = accountService;
	}

	@GetMapping
	AccountsDashboardResponse getDashboard(@AuthenticationPrincipal BankPrincipal principal) {
		return accountService.getDashboard(principal);
	}
}
