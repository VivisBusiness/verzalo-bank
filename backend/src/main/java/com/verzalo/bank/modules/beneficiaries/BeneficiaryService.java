package com.verzalo.bank.modules.beneficiaries;

import java.util.List;
import java.util.UUID;

import com.verzalo.bank.core.security.BankPrincipal;
import com.verzalo.bank.shared.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BeneficiaryService {

	private final BeneficiaryRepository beneficiaryRepository;

	public BeneficiaryService(BeneficiaryRepository beneficiaryRepository) {
		this.beneficiaryRepository = beneficiaryRepository;
	}

	public List<BeneficiaryResponse> list(BankPrincipal principal) {
		return beneficiaryRepository.findAllByUserId(principal.id()).stream()
				.map(BeneficiaryResponse::from)
				.toList();
	}

	public List<BeneficiaryResponse> dashboardList(BankPrincipal principal) {
		return beneficiaryRepository.findAllByUserId(principal.id()).stream()
				.limit(3)
				.map(BeneficiaryResponse::from)
				.toList();
	}

	public Beneficiary requireOwned(UUID id, UUID userId) {
		return beneficiaryRepository.findByIdAndUserId(id, userId)
				.orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "No encontramos ese beneficiario."));
	}

	@Transactional
	public BeneficiaryResponse create(
			BankPrincipal principal,
			String name,
			String bankName,
			String accountAlias) {
		UUID id = UUID.randomUUID();
		beneficiaryRepository.create(
				id, principal.id(), name.trim(), bankName.trim(), accountAlias.trim());
		return beneficiaryRepository.findByIdAndUserId(id, principal.id())
				.map(BeneficiaryResponse::from)
				.orElseThrow(() -> new IllegalStateException("El beneficiario creado no fue encontrado."));
	}

	@Transactional
	public BeneficiaryResponse update(
			BankPrincipal principal,
			UUID id,
			String name,
			String bankName,
			String accountAlias) {
		if (!beneficiaryRepository.update(
				id, principal.id(), name.trim(), bankName.trim(), accountAlias.trim())) {
			throw new ApiException(HttpStatus.NOT_FOUND, "No encontramos ese beneficiario.");
		}
		return beneficiaryRepository.findByIdAndUserId(id, principal.id())
				.map(BeneficiaryResponse::from)
				.orElseThrow(() -> new IllegalStateException("El beneficiario actualizado no fue encontrado."));
	}

	@Transactional
	public void delete(BankPrincipal principal, UUID id) {
		if (!beneficiaryRepository.delete(id, principal.id())) {
			throw new ApiException(HttpStatus.NOT_FOUND, "No encontramos ese beneficiario.");
		}
	}
}
