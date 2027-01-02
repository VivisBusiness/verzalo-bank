package com.verzalo.bank.modules.beneficiaries;

import java.time.OffsetDateTime;
import java.util.UUID;

public record Beneficiary(
		UUID id,
		String name,
		String bankName,
		String accountAlias,
		OffsetDateTime createdAt) {
}
