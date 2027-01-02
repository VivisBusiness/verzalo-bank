package com.verzalo.bank.modules.auth;

import java.math.BigDecimal;
import java.util.Locale;
import java.util.UUID;

import com.verzalo.bank.core.security.BankPrincipal;
import com.verzalo.bank.shared.ApiException;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthenticationService {

	private static final BigDecimal NEW_CUSTOMER_BALANCE = new BigDecimal("10000000.00");

	private final UserRepository userRepository;
	private final JdbcTemplate jdbcTemplate;
	private final PasswordEncoder passwordEncoder;

	public AuthenticationService(
			UserRepository userRepository,
			JdbcTemplate jdbcTemplate,
			PasswordEncoder passwordEncoder) {
		this.userRepository = userRepository;
		this.jdbcTemplate = jdbcTemplate;
		this.passwordEncoder = passwordEncoder;
	}

	@Transactional
	public BankPrincipal register(String displayName, String email, String password) {
		String normalizedEmail = normalizeEmail(email);
		if (userRepository.existsByEmail(normalizedEmail)) {
			throw new ApiException(HttpStatus.CONFLICT, "Ya existe una cuenta con ese correo.");
		}

		UUID userId = UUID.randomUUID();
		UserAccount user = new UserAccount(
				userId,
				displayName.trim(),
				normalizedEmail,
				passwordEncoder.encode(password),
				"CUSTOMER",
				true);
		try {
			userRepository.create(user);
		} catch (DuplicateKeyException exception) {
			throw new ApiException(HttpStatus.CONFLICT, "Ya existe una cuenta con ese correo.");
		}

		UUID checkingId = UUID.randomUUID();
		UUID savingsId = UUID.randomUUID();
		jdbcTemplate.update(
				"INSERT INTO bank_account (id, user_id, name, masked_number, kind, balance) "
						+ "VALUES (?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?)",
				checkingId,
				userId,
				"Cuenta Corriente",
				maskedNumber(),
				"CHECKING",
				NEW_CUSTOMER_BALANCE,
				savingsId,
				userId,
				"Cuenta de Ahorros",
				maskedNumber(),
				"SAVINGS",
				BigDecimal.ZERO.setScale(2));
		jdbcTemplate.update(
				"INSERT INTO bank_transaction "
						+ "(id, user_id, account_id, kind, direction, amount, description) "
						+ "VALUES (?, ?, ?, 'DEPOSIT', 'CREDIT', ?, ?)",
				UUID.randomUUID(),
				userId,
				checkingId,
				NEW_CUSTOMER_BALANCE,
				"Saldo inicial virtual");
		jdbcTemplate.update(
				"INSERT INTO bank_notification (id, user_id, title, message) VALUES (?, ?, ?, ?)",
				UUID.randomUUID(),
				userId,
				"Tu cuenta está lista",
				"Recibiste $ 10,000,000.00 de saldo virtual para probar Verzalo Bank.");

		return principal(user);
	}

	public BankPrincipal login(String email, String password) {
		UserAccount user = userRepository.findByEmail(normalizeEmail(email))
				.filter(UserAccount::active)
				.filter(account -> passwordEncoder.matches(password, account.passwordHash()))
				.orElseThrow(() -> new ApiException(
						HttpStatus.UNAUTHORIZED, "Correo o contraseña incorrectos."));
		return principal(user);
	}

	public BankPrincipal demoLogin(String demoEmail) {
		UserAccount user = userRepository.findByEmail(normalizeEmail(demoEmail))
				.filter(UserAccount::active)
				.filter(account -> "DEMO".equals(account.role()))
				.orElseThrow(() -> new ApiException(
						HttpStatus.SERVICE_UNAVAILABLE, "La cuenta demo aún no está disponible."));
		return principal(user);
	}

	private static String normalizeEmail(String email) {
		return email.trim().toLowerCase(Locale.ROOT);
	}

	private static String maskedNumber() {
		return "**** " + String.format("%04d", java.util.concurrent.ThreadLocalRandom.current()
				.nextInt(10_000));
	}

	private static BankPrincipal principal(UserAccount user) {
		return new BankPrincipal(user.id(), user.displayName(), user.email(), user.role());
	}
}
