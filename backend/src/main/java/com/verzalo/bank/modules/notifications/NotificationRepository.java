package com.verzalo.bank.modules.notifications;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

@Repository
public class NotificationRepository {

	private static final RowMapper<BankNotification> NOTIFICATION_ROW_MAPPER =
			(resultSet, rowNumber) -> new BankNotification(
					resultSet.getObject("id", UUID.class),
					resultSet.getString("title"),
					resultSet.getString("message"),
					resultSet.getObject("read_at") != null,
					resultSet.getObject("created_at", java.time.OffsetDateTime.class));

	private final JdbcTemplate jdbcTemplate;

	public NotificationRepository(JdbcTemplate jdbcTemplate) {
		this.jdbcTemplate = jdbcTemplate;
	}

	public List<BankNotification> findAllByUserId(UUID userId) {
		return jdbcTemplate.query(
				"SELECT id, title, message, read_at, created_at FROM bank_notification "
						+ "WHERE user_id = ? ORDER BY created_at DESC LIMIT 100",
				NOTIFICATION_ROW_MAPPER,
				userId);
	}

	public int countUnread(UUID userId) {
		Integer count = jdbcTemplate.queryForObject(
				"SELECT COUNT(*) FROM bank_notification WHERE user_id = ? AND read_at IS NULL",
				Integer.class,
				userId);
		return count == null ? 0 : count;
	}

	public void create(UUID userId, String title, String message) {
		jdbcTemplate.update(
				"INSERT INTO bank_notification (id, user_id, title, message) VALUES (?, ?, ?, ?)",
				UUID.randomUUID(),
				userId,
				title,
				message);
	}

	public boolean markRead(UUID id, UUID userId) {
		return jdbcTemplate.update(
				"UPDATE bank_notification SET read_at = COALESCE(read_at, CURRENT_TIMESTAMP) "
						+ "WHERE id = ? AND user_id = ?",
				id,
				userId) == 1;
	}

	public Optional<BankNotification> findByIdAndUserId(UUID id, UUID userId) {
		List<BankNotification> notifications = jdbcTemplate.query(
				"SELECT id, title, message, read_at, created_at FROM bank_notification "
						+ "WHERE id = ? AND user_id = ?",
				NOTIFICATION_ROW_MAPPER,
				id,
				userId);
		return notifications.stream().findFirst();
	}
}
