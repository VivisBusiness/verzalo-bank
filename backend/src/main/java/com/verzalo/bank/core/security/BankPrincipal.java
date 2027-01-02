package com.verzalo.bank.core.security;

import java.util.UUID;

public record BankPrincipal(UUID id, String displayName, String email, String role) {

	public boolean isDemo() {
		return "DEMO".equals(role);
	}

	public boolean canWrite() {
		return "CUSTOMER".equals(role);
	}
}
