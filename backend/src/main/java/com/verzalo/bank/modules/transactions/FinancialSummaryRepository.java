package com.verzalo.bank.modules.transactions;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Map;
import java.util.TreeMap;
import java.util.UUID;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowCallbackHandler;
import org.springframework.stereotype.Repository;

@Repository
public class FinancialSummaryRepository {

	private final JdbcTemplate jdbcTemplate;

	public FinancialSummaryRepository(JdbcTemplate jdbcTemplate) {
		this.jdbcTemplate = jdbcTemplate;
	}

	public Totals totals(UUID userId, LocalDate from, LocalDate before) {
		return jdbcTemplate.queryForObject(
				"SELECT "
						+ "COALESCE(SUM(amount) FILTER (WHERE direction = 'CREDIT'), 0.00) AS income, "
						+ "COALESCE(SUM(amount) FILTER (WHERE direction = 'DEBIT'), 0.00) AS expenses "
						+ "FROM bank_transaction WHERE user_id = ? "
						+ "AND occurred_at >= ? AND occurred_at < ?",
				(resultSet, rowNumber) -> new Totals(
						resultSet.getBigDecimal("income"),
						resultSet.getBigDecimal("expenses")),
				userId,
				from.atStartOfDay(java.time.ZoneOffset.UTC).toOffsetDateTime(),
				before.atStartOfDay(java.time.ZoneOffset.UTC).toOffsetDateTime());
	}

	public Map<LocalDate, BigDecimal> dailyNetActivity(
			UUID userId,
			LocalDate from,
			LocalDate before) {
		Map<LocalDate, BigDecimal> activity = new TreeMap<>();
		RowCallbackHandler rowCallbackHandler = resultSet -> activity.put(
				resultSet.getObject("activity_date", LocalDate.class),
				resultSet.getBigDecimal("net"));
		jdbcTemplate.query(
				"SELECT (occurred_at AT TIME ZONE 'UTC')::date AS activity_date, "
						+ "SUM(CASE direction WHEN 'CREDIT' THEN amount ELSE -amount END) AS net "
						+ "FROM bank_transaction WHERE user_id = ? "
						+ "AND occurred_at >= ? AND occurred_at < ? "
						+ "GROUP BY activity_date ORDER BY activity_date",
				rowCallbackHandler,
				userId,
				from.atStartOfDay(java.time.ZoneOffset.UTC).toOffsetDateTime(),
				before.atStartOfDay(java.time.ZoneOffset.UTC).toOffsetDateTime());
		return activity;
	}

	public record Totals(BigDecimal income, BigDecimal expenses) {
	}
}
