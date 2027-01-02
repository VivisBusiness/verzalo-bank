package com.verzalo.bank.modules.beneficiaries;

public record BeneficiaryResponse(
		String id,
		String name,
		String bankName,
		String accountAlias,
		String initials) {

	static BeneficiaryResponse from(Beneficiary beneficiary) {
		return new BeneficiaryResponse(
				beneficiary.id().toString(),
				beneficiary.name(),
				beneficiary.bankName(),
				beneficiary.accountAlias(),
				initials(beneficiary.name()));
	}

	private static String initials(String name) {
		return java.util.Arrays.stream(name.trim().split("\\s+"))
				.filter(part -> !part.isBlank())
				.limit(2)
				.map(part -> part.substring(0, 1).toUpperCase(java.util.Locale.ROOT))
				.collect(java.util.stream.Collectors.joining());
	}
}
