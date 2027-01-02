package com.verzalo.bank.modules.dashboard;

import java.util.List;

import com.verzalo.bank.core.security.BankPrincipal;
import com.verzalo.bank.modules.beneficiaries.BeneficiaryResponse;
import com.verzalo.bank.modules.beneficiaries.BeneficiaryService;
import org.springframework.stereotype.Service;

@Service
public class DashboardWidgetsService {

	private final BeneficiaryService beneficiaryService;

	public DashboardWidgetsService(BeneficiaryService beneficiaryService) {
		this.beneficiaryService = beneficiaryService;
	}

	public DashboardWidgetsResponse getWidgets(BankPrincipal principal) {
		List<DashboardWidgetsResponse.Beneficiary> beneficiaries =
				beneficiaryService.dashboardList(principal).stream()
						.map(DashboardWidgetsService::mapBeneficiary)
						.toList();
		String firstName = principal.displayName().split("\\s+")[0];
		return new DashboardWidgetsResponse(
				new DashboardWidgetsResponse.Hero(
						"Hola, " + firstName,
						"Gestiona tus finanzas de forma simple y segura",
						"Transferencias, pagos y más, todo desde un solo lugar.",
						"Explorar servicios",
						"/accounts"),
				List.of(
						new DashboardWidgetsResponse.QuickAction(
								"transfer", "Transferir", "send", "/transfers", true),
						new DashboardWidgetsResponse.QuickAction(
								"payment", "Pagar Servicios", "card", "/payments", false),
						new DashboardWidgetsResponse.QuickAction(
								"topup", "Recargar Celular", "phone", "/payments?type=topup", false)),
				beneficiaries,
				new DashboardWidgetsResponse.SecurityStatus(
						"Tu cuenta está protegida",
						"Tu sesión está protegida con una cookie segura y CSRF.",
						"Ver detalles",
						"/security"),
				new DashboardWidgetsResponse.AppDownload(
						"Descarga nuestra app",
						"Administra tus finanzas desde cualquier lugar",
						"Descargar en App Store",
						"#",
						"Descargar en Google Play",
						"#"));
	}

	private static DashboardWidgetsResponse.Beneficiary mapBeneficiary(
			BeneficiaryResponse beneficiary) {
		return new DashboardWidgetsResponse.Beneficiary(
				beneficiary.id(), beneficiary.name(), beneficiary.initials());
	}
}
