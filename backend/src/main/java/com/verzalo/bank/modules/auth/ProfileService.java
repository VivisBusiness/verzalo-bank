package com.verzalo.bank.modules.auth;

import com.verzalo.bank.core.security.BankPrincipal;
import com.verzalo.bank.shared.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProfileService {

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;

	public ProfileService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
	}

	public ProfileResponse getProfile(BankPrincipal principal) {
		return userRepository.findById(principal.id())
				.map(ProfileResponse::from)
				.orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "No encontramos el perfil."));
	}

	@Transactional
	public ProfileResponse updateDisplayName(BankPrincipal principal, String displayName) {
		requireWritable(principal);
		String normalizedName = displayName.trim();
		if (!userRepository.updateDisplayName(principal.id(), normalizedName)) {
			throw new ApiException(HttpStatus.NOT_FOUND, "No encontramos el perfil.");
		}
		return getProfile(principal);
	}

	@Transactional
	public void changePassword(
			BankPrincipal principal,
			String currentPassword,
			String newPassword) {
		requireWritable(principal);
		UserAccount user = userRepository.findById(principal.id())
				.orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "No encontramos el perfil."));
		if (!passwordEncoder.matches(currentPassword, user.passwordHash())) {
			throw new ApiException(HttpStatus.BAD_REQUEST, "La contraseña actual no es correcta.");
		}
		if (passwordEncoder.matches(newPassword, user.passwordHash())) {
			throw new ApiException(
					HttpStatus.BAD_REQUEST, "La contraseña nueva debe ser diferente a la actual.");
		}
		userRepository.updatePassword(principal.id(), passwordEncoder.encode(newPassword));
	}

	@Transactional
	public void deleteAccount(BankPrincipal principal) {
		requireWritable(principal);
		if (!userRepository.deleteCustomer(principal.id())) {
			throw new ApiException(HttpStatus.NOT_FOUND, "No encontramos la cuenta.");
		}
	}

	private static void requireWritable(BankPrincipal principal) {
		if (!principal.canWrite()) {
			throw new ApiException(
					HttpStatus.FORBIDDEN, "Regístrese para probar esta función.");
		}
	}
}
