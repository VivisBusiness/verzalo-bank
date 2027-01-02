package com.verzalo.bank.modules.dashboard;

import java.util.List;

public record DashboardWidgetsResponse(
		Hero hero,
		List<QuickAction> quickActions,
		List<Beneficiary> beneficiaries,
		SecurityStatus security,
		AppDownload appDownload) {

	public record Hero(String greeting, String title, String description, String actionLabel, String actionRoute) {
	}

	public record QuickAction(String id, String label, String icon, String route, boolean primary) {
	}

	public record Beneficiary(String id, String name, String initials) {
	}

	public record SecurityStatus(String title, String description, String actionLabel, String actionRoute) {
	}

	public record AppDownload(
			String title,
			String description,
			String appStoreLabel,
			String appStoreUrl,
			String playStoreLabel,
			String playStoreUrl) {
	}
}
