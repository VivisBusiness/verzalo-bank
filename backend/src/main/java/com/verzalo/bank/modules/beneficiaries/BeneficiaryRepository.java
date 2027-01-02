package com.verzalo.bank.modules.beneficiaries;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

@Repository
public class BeneficiaryRepository {

	private static final RowMapper<Beneficiary> BENEFICIARY_ROW_MAPPER =
			(resultSet, rowNumber) -> new Beneficiary(
					resultSet.getObject("id", UUID.class),
					resultSet.getString("name"),
					resultSet.getString("bank_name"),
					resultSet.getString("account_alias"),
					resultSet.getObject("created_at", java.time.OffsetDateTime.class));

	private final JdbcTemplate jdbcTemplate;

	public BeneficiaryRepository(JdbcTemplate jdbcTemplate) {
		this.jdbcTemplate = jdbcTemplate;
	}

	public List<Beneficiary> findAllByUserId(UUID userId) {
		return jdbcTemplate.query(
				"SELECT id, name, bank_name, account_alias, created_at "
						+ "FROM beneficiary WHERE user_id = ? ORDER BY name",
				BENEFICIARY_ROW_MAPPER,
				userId);
	}

	public Optional<Beneficiary> findByIdAndUserId(UUID id, UUID userId) {
		List<Beneficiary> beneficiaries = jdbcTemplate.query(
				"SELECT id, name, bank_name, account_alias, created_at "
						+ "FROM beneficiary WHERE id = ? AND user_id = ?",
				BENEFICIARY_ROW_MAPPER,
				id,
				userId);
		return beneficiaries.stream().findFirst();
	}

	public void create(UUID id, UUID userId, String name, String bankName, String accountAlias) {
		jdbcTemplate.update(
				"INSERT INTO beneficiary (id, user_id, name, bank_name, account_alias) "
						+ "VALUES (?, ?, ?, ?, ?)",
				id,
				userId,
				name,
				bankName,
				accountAlias);
	}

	public boolean update(UUID id, UUID userId, String name, String bankName, String accountAlias) {
		return jdbcTemplate.update(
				"UPDATE beneficiary SET name = ?, bank_name = ?, account_alias = ? "
						+ "WHERE id = ? AND user_id = ?",
				name,
				bankName,
				accountAlias,
				id,
				userId) == 1;
	}

	public boolean delete(UUID id, UUID userId) {
		return jdbcTemplate.update(
				"DELETE FROM beneficiary WHERE id = ? AND user_id = ?",
				id,
				userId) == 1;
	}
}
