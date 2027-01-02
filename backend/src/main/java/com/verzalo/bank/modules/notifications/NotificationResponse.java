package com.verzalo.bank.modules.notifications;

import java.time.OffsetDateTime;

public record NotificationResponse(
		String id,
		String title,
		String message,
		boolean read,
		OffsetDateTime createdAt) {

	static NotificationResponse from(BankNotification notification) {
		return new NotificationResponse(
				notification.id().toString(),
				notification.title(),
				notification.message(),
				notification.read(),
				notification.createdAt());
	}
}
