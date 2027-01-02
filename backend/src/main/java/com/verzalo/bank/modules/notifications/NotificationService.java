package com.verzalo.bank.modules.notifications;

import java.util.List;
import java.util.UUID;

import com.verzalo.bank.core.security.BankPrincipal;
import com.verzalo.bank.shared.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class NotificationService {

	private final NotificationRepository notificationRepository;

	public NotificationService(NotificationRepository notificationRepository) {
		this.notificationRepository = notificationRepository;
	}

	public List<NotificationResponse> list(BankPrincipal principal) {
		return notificationRepository.findAllByUserId(principal.id()).stream()
				.map(NotificationResponse::from)
				.toList();
	}

	public int unreadCount(BankPrincipal principal) {
		return notificationRepository.countUnread(principal.id());
	}

	@Transactional
	public void create(UUID userId, String title, String message) {
		notificationRepository.create(userId, title, message);
	}

	@Transactional
	public NotificationResponse markRead(BankPrincipal principal, UUID id) {
		if (!notificationRepository.markRead(id, principal.id())) {
			throw new ApiException(HttpStatus.NOT_FOUND, "No encontramos esa notificación.");
		}
		return notificationRepository.findByIdAndUserId(id, principal.id())
				.map(NotificationResponse::from)
				.orElseThrow(() -> new ApiException(
						HttpStatus.NOT_FOUND, "No encontramos esa notificación."));
	}
}
