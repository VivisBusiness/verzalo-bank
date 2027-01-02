package com.verzalo.bank.modules.notifications;

import java.time.OffsetDateTime;
import java.util.UUID;

public record BankNotification(
		UUID id,
		String title,
		String message,
		boolean read,
		OffsetDateTime createdAt) {
}
