package com.verzalo.bank.modules.auth;

import com.verzalo.bank.core.security.BankPrincipal;
import com.verzalo.bank.core.security.SessionAuthenticationService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

	private final AuthenticationService authenticationService;
	private final SessionAuthenticationService sessionAuthenticationService;
	private final String demoEmail;

	public AuthController(
			AuthenticationService authenticationService,
			SessionAuthenticationService sessionAuthenticationService,
			@Value("${DEMO_EMAIL:demo@verzalo.local}") String demoEmail) {
		this.authenticationService = authenticationService;
		this.sessionAuthenticationService = sessionAuthenticationService;
		this.demoEmail = demoEmail;
	}

	@PostMapping("/register")
	@ResponseStatus(HttpStatus.CREATED)
	UserResponse register(
			@Valid @RequestBody RegisterRequest requestBody,
			HttpServletRequest request,
			HttpServletResponse response) {
		BankPrincipal principal = authenticationService.register(
				requestBody.name(), requestBody.email(), requestBody.password());
		sessionAuthenticationService.authenticate(principal, request, response);
		return UserResponse.from(principal);
	}

	@PostMapping("/login")
	UserResponse login(
			@Valid @RequestBody LoginRequest requestBody,
			HttpServletRequest request,
			HttpServletResponse response) {
		BankPrincipal principal = authenticationService.login(
				requestBody.email(), requestBody.password());
		sessionAuthenticationService.authenticate(principal, request, response);
		return UserResponse.from(principal);
	}

	@PostMapping("/demo")
	UserResponse demo(HttpServletRequest request, HttpServletResponse response) {
		BankPrincipal principal = authenticationService.demoLogin(demoEmail);
		sessionAuthenticationService.authenticate(principal, request, response);
		return UserResponse.from(principal);
	}

	@GetMapping("/session")
	UserResponse session(@AuthenticationPrincipal BankPrincipal principal) {
		return UserResponse.from(principal);
	}

	@PostMapping("/logout")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	void logout(HttpServletRequest request, HttpServletResponse response) {
		sessionAuthenticationService.clear(request, response);
	}

	public record RegisterRequest(
			@NotBlank @Size(max = 80) String name,
			@NotBlank @Email @Size(max = 254) String email,
			@NotBlank @Size(min = 8, max = 72) String password) {
	}

	public record LoginRequest(
			@NotBlank @Email @Size(max = 254) String email,
			@NotBlank @Size(max = 72) String password) {
	}

	public record UserResponse(
			String id,
			String name,
			String email,
			String role,
			boolean canWrite) {

		static UserResponse from(BankPrincipal principal) {
			return new UserResponse(
					principal.id().toString(),
					principal.displayName(),
					principal.email(),
					principal.role(),
					principal.canWrite());
		}
	}
}
