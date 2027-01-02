package com.verzalo.bank.core.security;

import java.util.List;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.context.SecurityContextHolderStrategy;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.stereotype.Service;

@Service
public class SessionAuthenticationService {

	private final SecurityContextRepository securityContextRepository;
	private final SecurityContextHolderStrategy securityContextHolderStrategy =
			SecurityContextHolder.getContextHolderStrategy();

	public SessionAuthenticationService(SecurityContextRepository securityContextRepository) {
		this.securityContextRepository = securityContextRepository;
	}

	public void authenticate(
			BankPrincipal principal,
			HttpServletRequest request,
			HttpServletResponse response) {
		request.getSession(true);
		request.changeSessionId();

		UsernamePasswordAuthenticationToken authentication =
				UsernamePasswordAuthenticationToken.authenticated(
						principal,
						null,
						List.of(new SimpleGrantedAuthority("ROLE_" + principal.role())));
		SecurityContext context = securityContextHolderStrategy.createEmptyContext();
		context.setAuthentication(authentication);
		securityContextHolderStrategy.setContext(context);
		securityContextRepository.saveContext(context, request, response);
	}

	public void clear(HttpServletRequest request, HttpServletResponse response) {
		securityContextHolderStrategy.clearContext();
		request.getSession(false);
		if (request.getSession(false) != null) {
			request.getSession(false).invalidate();
		}
		securityContextRepository.saveContext(
				securityContextHolderStrategy.createEmptyContext(), request, response);
	}
}
