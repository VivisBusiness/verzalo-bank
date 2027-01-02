package com.verzalo.bank.modules.transactions;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Set;

import com.verzalo.bank.core.security.BankPrincipal;
import com.verzalo.bank.shared.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class TransactionService {

	private static final Set<String> ALLOWED_KINDS =
			Set.of("DEPOSIT", "TRANSFER", "PAYMENT", "TOP_UP");

	private final TransactionRepository transactionRepository;

	public TransactionService(TransactionRepository transactionRepository) {
		this.transactionRepository = transactionRepository;
	}

	public List<TransactionResponse> recent(BankPrincipal principal, int requestedLimit) {
		int limit = Math.max(1, Math.min(requestedLimit, 50));
		return transactionRepository.findRecent(principal.id(), limit).stream()
				.map(TransactionResponse::from)
				.toList();
	}

	public List<TransactionResponse> filter(
			BankPrincipal principal,
			String query,
			String kind,
			LocalDate from,
			LocalDate to) {
		String normalizedKind = kind == null || kind.isBlank()
				? null
				: kind.trim().toUpperCase(java.util.Locale.ROOT);
		if (normalizedKind != null && !ALLOWED_KINDS.contains(normalizedKind)) {
			throw new ApiException(HttpStatus.BAD_REQUEST, "El tipo de movimiento no es válido.");
		}
		if (from != null && to != null && from.isAfter(to)) {
			throw new ApiException(HttpStatus.BAD_REQUEST, "El rango de fechas no es válido.");
		}

		OffsetDateTime start = from == null ? null : from.atStartOfDay().atOffset(ZoneOffset.UTC);
		OffsetDateTime end = to == null ? null
				: to.plusDays(1).atStartOfDay().atOffset(ZoneOffset.UTC);
		return transactionRepository.findFiltered(
						principal.id(), query, normalizedKind, start, end).stream()
				.map(TransactionResponse::from)
				.toList();
	}
}
