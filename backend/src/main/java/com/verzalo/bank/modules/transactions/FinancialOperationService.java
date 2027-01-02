package com.verzalo.bank.modules.transactions;

import java.math.BigDecimal;
import java.util.UUID;

import com.verzalo.bank.core.security.BankPrincipal;
import com.verzalo.bank.modules.accounts.AccountService;
import com.verzalo.bank.modules.beneficiaries.Beneficiary;
import com.verzalo.bank.modules.beneficiaries.BeneficiaryService;
import com.verzalo.bank.modules.notifications.NotificationService;
import com.verzalo.bank.shared.ApiException;
import com.verzalo.bank.shared.MoneyResponse;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class FinancialOperationService {

	private final AccountService accountService;
	private final BeneficiaryService beneficiaryService;
	private final TransactionRepository transactionRepository;
	private final NotificationService notificationService;

	public FinancialOperationService(
			AccountService accountService,
			BeneficiaryService beneficiaryService,
			TransactionRepository transactionRepository,
			NotificationService notificationService) {
		this.accountService = accountService;
		this.beneficiaryService = beneficiaryService;
		this.transactionRepository = transactionRepository;
		this.notificationService = notificationService;
	}

	@Transactional
	public FinancialOperationResponse transfer(
			BankPrincipal principal,
			UUID accountId,
			UUID beneficiaryId,
			String amountText) {
		BigDecimal amount = parseAmount(amountText);
		accountService.requireOwnedAccount(accountId, principal.id(), true);
		Beneficiary beneficiary = beneficiaryService.requireOwned(beneficiaryId, principal.id());
		String description = "Transferencia a " + beneficiary.name();
		return debitAndRecord(
				principal, accountId, "TRANSFER", amount, description,
				"Transferencia realizada", "Se envió una transferencia simulada a "
						+ beneficiary.name() + ".");
	}

	@Transactional
	public FinancialOperationResponse payment(
			BankPrincipal principal,
			UUID accountId,
			String serviceName,
			String reference,
			String amountText) {
		BigDecimal amount = parseAmount(amountText);
		accountService.requireOwnedAccount(accountId, principal.id(), true);
		String description = "Pago de servicio · " + serviceName.trim();
		return debitAndRecord(
				principal, accountId, "PAYMENT", amount, description,
				"Pago simulado realizado", "Se registró el pago de " + serviceName.trim()
						+ " con referencia " + reference.trim() + ".");
	}

	@Transactional
	public FinancialOperationResponse topUp(
			BankPrincipal principal,
			UUID accountId,
			String carrier,
			String phone,
			String amountText) {
		BigDecimal amount = parseAmount(amountText);
		accountService.requireOwnedAccount(accountId, principal.id(), true);
		String description = "Recarga de celular · " + carrier.trim();
		return debitAndRecord(
				principal, accountId, "TOP_UP", amount, description,
				"Recarga simulada realizada", "Se registró una recarga simulada para "
						+ phone + ".");
	}

	private FinancialOperationResponse debitAndRecord(
			BankPrincipal principal,
			UUID accountId,
			String kind,
			BigDecimal amount,
			String description,
			String notificationTitle,
			String notificationMessage) {
		if (!accountService.debit(accountId, principal.id(), amount)) {
			throw new ApiException(HttpStatus.CONFLICT, "No tienes saldo suficiente para esta operación.");
		}

		UUID transactionId = UUID.randomUUID();
		java.time.OffsetDateTime occurredAt = java.time.OffsetDateTime.now(java.time.ZoneOffset.UTC);
		transactionRepository.create(
				transactionId,
				principal.id(),
				accountId,
				kind,
				"DEBIT",
				amount,
				description,
				UUID.randomUUID());
		notificationService.create(principal.id(), notificationTitle, notificationMessage);
		return new FinancialOperationResponse(
				transactionId.toString(),
				kind.toLowerCase().replace("_", ""),
				description,
				MoneyResponse.usd(amount),
				occurredAt);
	}

	private static BigDecimal parseAmount(String amountText) {
		if (amountText == null
				|| !amountText.matches("(?:0|[1-9][0-9]{0,16})(?:\\.[0-9]{1,2})?")) {
			throw new ApiException(HttpStatus.BAD_REQUEST, "El monto debe ser un decimal válido en USD.");
		}
		BigDecimal amount = new BigDecimal(amountText).setScale(2, java.math.RoundingMode.UNNECESSARY);
		if (amount.signum() <= 0) {
			throw new ApiException(HttpStatus.BAD_REQUEST, "El monto debe ser mayor que cero.");
		}
		return amount;
	}
}
