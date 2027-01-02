package com.verzalo.bank.modules.accounts;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

@Repository
public class AccountRepository {

	private static final RowMapper<BankAccount> ACCOUNT_ROW_MAPPER = (resultSet, rowNumber) ->
			new BankAccount(
					resultSet.getObject("id", UUID.class),
					resultSet.getObject("user_id", UUID.class),
					resultSet.getString("name"),
					resultSet.getString("masked_number"),
					resultSet.getString("kind"),
					resultSet.getBigDecimal("balance"),
					resultSet.getString("currency"));

	private final JdbcTemplate jdbcTemplate;

	public AccountRepository(JdbcTemplate jdbcTemplate) {
		this.jdbcTemplate = jdbcTemplate;
	}

	public List<BankAccount> findAllByUserId(UUID userId) {
		return jdbcTemplate.query(
				"SELECT id, user_id, name, masked_number, kind, balance, currency "
						+ "FROM bank_account WHERE user_id = ? ORDER BY created_at, kind",
				ACCOUNT_ROW_MAPPER,
				userId);
	}

	public Optional<BankAccount> findByIdAndUserId(UUID accountId, UUID userId) {
		List<BankAccount> accounts = jdbcTemplate.query(
				"SELECT id, user_id, name, masked_number, kind, balance, currency "
						+ "FROM bank_account WHERE id = ? AND user_id = ?",
				ACCOUNT_ROW_MAPPER,
				accountId,
				userId);
		return accounts.stream().findFirst();
	}

	public Optional<BankAccount> findByIdAndUserIdForUpdate(UUID accountId, UUID userId) {
		List<BankAccount> accounts = jdbcTemplate.query(
				"SELECT id, user_id, name, masked_number, kind, balance, currency "
						+ "FROM bank_account WHERE id = ? AND user_id = ? FOR UPDATE",
				ACCOUNT_ROW_MAPPER,
				accountId,
				userId);
		return accounts.stream().findFirst();
	}

	public BigDecimal sumBalance(UUID userId) {
		return jdbcTemplate.queryForObject(
				"SELECT COALESCE(SUM(balance), 0.00) FROM bank_account WHERE user_id = ?",
				BigDecimal.class,
				userId);
	}

	public BigDecimal netActivity(UUID userId, java.time.OffsetDateTime start, java.time.OffsetDateTime end) {
		return jdbcTemplate.queryForObject(
				"SELECT COALESCE(SUM(CASE direction WHEN 'CREDIT' THEN amount ELSE -amount END), 0.00) "
						+ "FROM bank_transaction WHERE user_id = ? AND occurred_at >= ? AND occurred_at < ?",
				BigDecimal.class,
				userId,
				start,
				end);
	}

	public void create(
			UUID id,
			UUID userId,
			String name,
			String maskedNumber,
			String kind,
			BigDecimal balance) {
		jdbcTemplate.update(
				"INSERT INTO bank_account (id, user_id, name, masked_number, kind, balance) "
						+ "VALUES (?, ?, ?, ?, ?, ?)",
				id,
				userId,
				name,
				maskedNumber,
				kind,
				balance);
	}

	public boolean debit(UUID accountId, UUID userId, BigDecimal amount) {
		return jdbcTemplate.update(
				"UPDATE bank_account SET balance = balance - ? "
						+ "WHERE id = ? AND user_id = ? AND balance >= ?",
				amount,
				accountId,
				userId,
				amount) == 1;
	}

	public void credit(UUID accountId, UUID userId, BigDecimal amount) {
		jdbcTemplate.update(
				"UPDATE bank_account SET balance = balance + ? WHERE id = ? AND user_id = ?",
				amount,
				accountId,
				userId);
	}
}
