package com.verzalo.bank.modules.auth;

import com.verzalo.bank.core.security.BankPrincipal;
import com.verzalo.bank.core.security.SessionAuthenticationService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

	private final ProfileService profileService;
	private final SessionAuthenticationService sessionAuthenticationService;

	public ProfileController(
			ProfileService profileService,
			SessionAuthenticationService sessionAuthenticationService) {
		this.profileService = profileService;
		this.sessionAuthenticationService = sessionAuthenticationService;
	}

	@GetMapping
	ProfileResponse getProfile(@AuthenticationPrincipal BankPrincipal principal) {
		return profileService.getProfile(principal);
	}

	@PatchMapping
	ProfileResponse updateDisplayName(
			@AuthenticationPrincipal BankPrincipal principal,
			@Valid @RequestBody UpdateProfileRequest request,
			HttpServletRequest httpRequest,
			HttpServletResponse httpResponse) {
		ProfileResponse updated = profileService.updateDisplayName(principal, request.name());
		sessionAuthenticationService.authenticate(
				new BankPrincipal(
						UUID.fromString(updated.id()),
						updated.name(),
						updated.email(),
						updated.role()),
				httpRequest,
				httpResponse);
		return updated;
	}

	@PutMapping("/password")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	void changePassword(
			@AuthenticationPrincipal BankPrincipal principal,
			@Valid @RequestBody ChangePasswordRequest request,
			HttpServletRequest httpRequest,
			HttpServletResponse httpResponse) {
		profileService.changePassword(principal, request.currentPassword(), request.newPassword());
		sessionAuthenticationService.authenticate(principal, httpRequest, httpResponse);
	}

	@DeleteMapping
	@ResponseStatus(HttpStatus.NO_CONTENT)
	void deleteAccount(
			@AuthenticationPrincipal BankPrincipal principal,
			HttpServletRequest request,
			HttpServletResponse response) {
		profileService.deleteAccount(principal);
		sessionAuthenticationService.clear(request, response);
	}

	public record UpdateProfileRequest(@NotBlank @Size(max = 80) String name) {
	}

	public record ChangePasswordRequest(
			@NotBlank @Size(max = 72) String currentPassword,
			@NotBlank @Size(min = 8, max = 72) String newPassword) {
	}
}
