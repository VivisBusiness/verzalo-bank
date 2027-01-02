package com.verzalo.bank.modules.notifications;

import java.util.List;
import java.util.UUID;

import com.verzalo.bank.core.security.BankPrincipal;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

	private final NotificationService notificationService;

	public NotificationController(NotificationService notificationService) {
		this.notificationService = notificationService;
	}

	@GetMapping
	List<NotificationResponse> list(@AuthenticationPrincipal BankPrincipal principal) {
		return notificationService.list(principal);
	}

	@GetMapping("/unread-count")
	UnreadCount unreadCount(@AuthenticationPrincipal BankPrincipal principal) {
		return new UnreadCount(notificationService.unreadCount(principal));
	}

	@PatchMapping("/{id}/read")
	NotificationResponse markRead(
			@AuthenticationPrincipal BankPrincipal principal,
			@PathVariable UUID id) {
		return notificationService.markRead(principal, id);
	}

	public record UnreadCount(int count) {
	}
}
