package com.verzalo.bank.modules.auth;

public record ProfileResponse(String id, String name, String email, String role, boolean canWrite) {

	static ProfileResponse from(UserAccount user) {
		return new ProfileResponse(
				user.id().toString(),
				user.displayName(),
				user.email(),
				user.role(),
				"CUSTOMER".equals(user.role()));
	}
}
