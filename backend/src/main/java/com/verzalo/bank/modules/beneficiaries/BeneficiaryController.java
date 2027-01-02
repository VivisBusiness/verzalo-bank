package com.verzalo.bank.modules.beneficiaries;

import java.util.List;
import java.util.UUID;

import com.verzalo.bank.core.security.BankPrincipal;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/beneficiaries")
public class BeneficiaryController {

	private final BeneficiaryService beneficiaryService;

	public BeneficiaryController(BeneficiaryService beneficiaryService) {
		this.beneficiaryService = beneficiaryService;
	}

	@GetMapping
	List<BeneficiaryResponse> list(@AuthenticationPrincipal BankPrincipal principal) {
		return beneficiaryService.list(principal);
	}

	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	BeneficiaryResponse create(
			@AuthenticationPrincipal BankPrincipal principal,
			@Valid @RequestBody BeneficiaryRequest request) {
		return beneficiaryService.create(
				principal, request.name(), request.bankName(), request.accountAlias());
	}

	@PutMapping("/{id}")
	BeneficiaryResponse update(
			@AuthenticationPrincipal BankPrincipal principal,
			@PathVariable UUID id,
			@Valid @RequestBody BeneficiaryRequest request) {
		return beneficiaryService.update(
				principal, id, request.name(), request.bankName(), request.accountAlias());
	}

	@DeleteMapping("/{id}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	void delete(@AuthenticationPrincipal BankPrincipal principal, @PathVariable UUID id) {
		beneficiaryService.delete(principal, id);
	}

	public record BeneficiaryRequest(
			@NotBlank @Size(max = 80) String name,
			@NotBlank @Size(max = 80) String bankName,
			@NotBlank @Size(max = 80) String accountAlias) {
	}
}
