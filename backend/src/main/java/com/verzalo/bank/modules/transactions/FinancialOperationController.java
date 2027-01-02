package com.verzalo.bank.modules.transactions;

import java.util.UUID;

import com.verzalo.bank.core.security.BankPrincipal;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class FinancialOperationController {

	private final FinancialOperationService operationService;

	public FinancialOperationController(FinancialOperationService operationService) {
		this.operationService = operationService;
	}

	@PostMapping("/transfers")
	@ResponseStatus(HttpStatus.CREATED)
	FinancialOperationResponse transfer(
			@AuthenticationPrincipal BankPrincipal principal,
			@Valid @RequestBody TransferRequest request) {
		return operationService.transfer(
				principal, request.accountId(), request.beneficiaryId(), request.amount());
	}

	@PostMapping("/payments")
	@ResponseStatus(HttpStatus.CREATED)
	FinancialOperationResponse payment(
			@AuthenticationPrincipal BankPrincipal principal,
			@Valid @RequestBody PaymentRequest request) {
		return operationService.payment(
				principal,
				request.accountId(),
				request.serviceName(),
				request.reference(),
				request.amount());
	}

	@PostMapping("/topups")
	@ResponseStatus(HttpStatus.CREATED)
	FinancialOperationResponse topUp(
			@AuthenticationPrincipal BankPrincipal principal,
			@Valid @RequestBody TopUpRequest request) {
		return operationService.topUp(
				principal,
				request.accountId(),
				request.carrier(),
				request.phone(),
				request.amount());
	}

	public record TransferRequest(
			@NotNull UUID accountId,
			@NotNull UUID beneficiaryId,
			@NotBlank @Pattern(regexp = "(?:0|[1-9][0-9]{0,16})(?:\\.[0-9]{1,2})?") String amount) {
	}

	public record PaymentRequest(
			@NotNull UUID accountId,
			@NotBlank @Size(max = 80) String serviceName,
			@NotBlank @Size(max = 80) String reference,
			@NotBlank @Pattern(regexp = "(?:0|[1-9][0-9]{0,16})(?:\\.[0-9]{1,2})?") String amount) {
	}

	public record TopUpRequest(
			@NotNull UUID accountId,
			@NotBlank @Size(max = 40) String carrier,
			@NotBlank @Pattern(regexp = "\\+?[0-9]{7,15}") String phone,
			@NotBlank @Pattern(regexp = "(?:0|[1-9][0-9]{0,16})(?:\\.[0-9]{1,2})?") String amount) {
	}
}
