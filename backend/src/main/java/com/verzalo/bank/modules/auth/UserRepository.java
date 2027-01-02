package com.verzalo.bank.modules.auth;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

@Repository
public class UserRepository {

	private static final RowMapper<UserAccount> USER_ROW_MAPPER = (resultSet, rowNumber) ->
			new UserAccount(
					resultSet.getObject("id", UUID.class),
					resultSet.getString("display_name"),
					resultSet.getString("email"),
					resultSet.getString("password_hash"),
					resultSet.getString("role"),
					resultSet.getBoolean("active"));

	private final JdbcTemplate jdbcTemplate;

	public UserRepository(JdbcTemplate jdbcTemplate) {
		this.jdbcTemplate = jdbcTemplate;
	}

	public Optional<UserAccount> findByEmail(String email) {
		List<UserAccount> users = jdbcTemplate.query(
				"SELECT id, display_name, email, password_hash, role, active "
						+ "FROM app_user WHERE email = ?",
				USER_ROW_MAPPER,
				email);
		return users.stream().findFirst();
	}

	public Optional<UserAccount> findById(UUID id) {
		List<UserAccount> users = jdbcTemplate.query(
				"SELECT id, display_name, email, password_hash, role, active "
						+ "FROM app_user WHERE id = ?",
				USER_ROW_MAPPER,
				id);
		return users.stream().findFirst();
	}

	public boolean existsByEmail(String email) {
		Boolean exists = jdbcTemplate.queryForObject(
				"SELECT EXISTS (SELECT 1 FROM app_user WHERE email = ?)",
				Boolean.class,
				email);
		return Boolean.TRUE.equals(exists);
	}

	public void create(UserAccount user) {
		jdbcTemplate.update(
				"INSERT INTO app_user (id, email, display_name, password_hash, role, active) "
						+ "VALUES (?, ?, ?, ?, ?, ?)",
				user.id(),
				user.email(),
				user.displayName(),
				user.passwordHash(),
				user.role(),
				user.active());
	}

	public boolean updateDisplayName(UUID id, String displayName) {
		return jdbcTemplate.update(
				"UPDATE app_user SET display_name = ? WHERE id = ? AND role = 'CUSTOMER'",
				displayName,
				id) == 1;
	}

	public boolean updatePassword(UUID id, String passwordHash) {
		return jdbcTemplate.update(
				"UPDATE app_user SET password_hash = ? WHERE id = ? AND role = 'CUSTOMER'",
				passwordHash,
				id) == 1;
	}

	public boolean deleteCustomer(UUID id) {
		return jdbcTemplate.update(
				"DELETE FROM app_user WHERE id = ? AND role = 'CUSTOMER'",
				id) == 1;
	}
}
