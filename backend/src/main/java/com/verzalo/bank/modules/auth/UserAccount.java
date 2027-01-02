package com.verzalo.bank.modules.auth;

import java.util.UUID;

public record UserAccount(
		UUID id,
		String displayName,
		String email,
		String passwordHash,
		String role,
		boolean active) {
}
