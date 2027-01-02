package com.verzalo.bank.modules.dashboard;

import com.verzalo.bank.core.security.BankPrincipal;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard/widgets")
public class DashboardWidgetsController {

	private final DashboardWidgetsService dashboardWidgetsService;

	public DashboardWidgetsController(DashboardWidgetsService dashboardWidgetsService) {
		this.dashboardWidgetsService = dashboardWidgetsService;
	}

	@GetMapping
	DashboardWidgetsResponse getWidgets(@AuthenticationPrincipal BankPrincipal principal) {
		return dashboardWidgetsService.getWidgets(principal);
	}
}
