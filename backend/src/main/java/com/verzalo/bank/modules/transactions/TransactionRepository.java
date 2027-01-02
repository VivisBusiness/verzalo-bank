package com.verzalo.bank.modules.transactions;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

@Repository
public class TransactionRepository {

	private static final RowMapper<BankTransaction> TRANSACTION_ROW_MAPPER =
			(resultSet, rowNumber) -> new BankTransaction(
					resultSet.getObject("id", UUID.class),
					resultSet.getObject("account_id", UUID.class),
					resultSet.getString("kind"),
					resultSet.getString("direction"),
					resultSet.getBigDecimal("amount"),
					resultSet.getString("description"),
					resultSet.getObject("occurred_at", OffsetDateTime.class));

	private final JdbcTemplate jdbcTemplate;

	public TransactionRepository(JdbcTemplate jdbcTemplate) {
		this.jdbcTemplate = jdbcTemplate;
	}

	public List<BankTransaction> findRecent(UUID userId, int limit) {
		return jdbcTemplate.query(
				"SELECT id, account_id, kind, direction, amount, description, occurred_at "
						+ "FROM bank_transaction WHERE user_id = ? "
						+ "ORDER BY occurred_at DESC LIMIT ?",
				TRANSACTION_ROW_MAPPER,
				userId,
				limit);
	}

	public List<BankTransaction> findFiltered(
			UUID userId,
			String query,
			String kind,
			OffsetDateTime from,
			OffsetDateTime before) {
		StringBuilder sql = new StringBuilder(
				"SELECT id, account_id, kind, direction, amount, description, occurred_at "
						+ "FROM bank_transaction WHERE user_id = ?");
		java.util.ArrayList<Object> parameters = new java.util.ArrayList<>();
		parameters.add(userId);
		if (query != null && !query.isBlank()) {
			sql.append(" AND LOWER(description) LIKE ?");
			parameters.add("%" + query.trim().toLowerCase(java.util.Locale.ROOT) + "%");
		}
		if (kind != null && !kind.isBlank()) {
			sql.append(" AND kind = ?");
			parameters.add(kind);
		}
		if (from != null) {
			sql.append(" AND occurred_at >= ?");
			parameters.add(from);
		}
		if (before != null) {
			sql.append(" AND occurred_at < ?");
			parameters.add(before);
		}
		sql.append(" ORDER BY occurred_at DESC LIMIT 200");
		return jdbcTemplate.query(sql.toString(), TRANSACTION_ROW_MAPPER, parameters.toArray());
	}

	public void create(
			UUID id,
			UUID userId,
			UUID accountId,
			String kind,
			String direction,
			BigDecimal amount,
			String description,
			UUID referenceId) {
		jdbcTemplate.update(
				"INSERT INTO bank_transaction "
						+ "(id, user_id, account_id, kind, direction, amount, description, reference_id) "
						+ "VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
				id,
				userId,
				accountId,
				kind,
				direction,
				amount,
				description,
				referenceId);
	}
}
