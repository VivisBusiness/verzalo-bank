package com.verzalo.bank.modules.auth;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class DemoDataSeeder implements ApplicationRunner {

	private final UserRepository userRepository;
	private final JdbcTemplate jdbcTemplate;
	private final PasswordEncoder passwordEncoder;
	private final String demoEmail;

	public DemoDataSeeder(
			UserRepository userRepository,
			JdbcTemplate jdbcTemplate,
			PasswordEncoder passwordEncoder,
			@Value("${DEMO_EMAIL:demo@verzalo.local}") String demoEmail) {
		this.userRepository = userRepository;
		this.jdbcTemplate = jdbcTemplate;
		this.passwordEncoder = passwordEncoder;
		this.demoEmail = demoEmail;
	}

	@Override
	@Transactional
	public void run(ApplicationArguments args) {
		if (userRepository.existsByEmail(demoEmail)) {
			return;
		}

		UUID userId = UUID.randomUUID();
		UUID checkingId = UUID.randomUUID();
		UUID savingsId = UUID.randomUUID();
		userRepository.create(new UserAccount(
				userId,
				"Carlos Rodriguez",
				demoEmail,
				passwordEncoder.encode(UUID.randomUUID().toString()),
				"DEMO",
				true));
		jdbcTemplate.update(
				"INSERT INTO bank_account (id, user_id, name, masked_number, kind, balance) "
						+ "VALUES (?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?)",
				checkingId,
				userId,
				"Cuenta Corriente",
				"**** 4587",
				"CHECKING",
				new BigDecimal("7250.30"),
				savingsId,
				userId,
				"Cuenta de Ahorros",
				"**** 1234",
				"SAVINGS",
				new BigDecimal("5200.45"));

		insertTransaction(userId, checkingId, "TRANSFER", "DEBIT",
				"250.00", "Transferencia enviada a María López", 1);
		insertTransaction(userId, checkingId, "DEPOSIT", "CREDIT",
				"1200.00", "Depósito recibido", 2);
		insertTransaction(userId, checkingId, "PAYMENT", "DEBIT",
				"89.90", "Pago de servicio · Luz", 3);
		insertTransaction(userId, savingsId, "DEPOSIT", "CREDIT",
				"300.00", "Ahorro recibido", 5);
		insertTransaction(userId, savingsId, "TOP_UP", "DEBIT",
				"25.00", "Recarga de celular", 8);

		insertBeneficiary(userId, "María López", "Banco Verzalo", "Cuenta **** 8891");
		insertBeneficiary(userId, "Juan Ramírez", "Banco Verzalo", "Cuenta **** 2034");
		insertBeneficiary(userId, "Pedro Pérez", "Banco Verzalo", "Cuenta **** 7752");

		insertNotification(userId, "Tu cuenta está protegida",
				"Tu sesión usa una cookie segura y protección CSRF.");
		insertNotification(userId, "Nuevo movimiento",
				"Recibiste un depósito simulado en tu cuenta corriente.");
		insertNotification(userId, "Consejo de seguridad",
				"Nunca compartas tu contraseña con otras personas.");
	}

	private void insertTransaction(
			UUID userId,
			UUID accountId,
			String kind,
			String direction,
			String amount,
			String description,
			int daysAgo) {
		jdbcTemplate.update(
				"INSERT INTO bank_transaction "
						+ "(id, user_id, account_id, kind, direction, amount, description, occurred_at) "
						+ "VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
				UUID.randomUUID(),
				userId,
				accountId,
				kind,
				direction,
				new BigDecimal(amount),
				description,
				OffsetDateTime.now(ZoneOffset.UTC).minusDays(daysAgo));
	}

	private void insertBeneficiary(UUID userId, String name, String bank, String alias) {
		jdbcTemplate.update(
				"INSERT INTO beneficiary (id, user_id, name, bank_name, account_alias) "
						+ "VALUES (?, ?, ?, ?, ?)",
				UUID.randomUUID(),
				userId,
				name,
				bank,
				alias);
	}

	private void insertNotification(UUID userId, String title, String message) {
		jdbcTemplate.update(
				"INSERT INTO bank_notification (id, user_id, title, message) VALUES (?, ?, ?, ?)",
				UUID.randomUUID(),
				userId,
				title,
				message);
	}
}
