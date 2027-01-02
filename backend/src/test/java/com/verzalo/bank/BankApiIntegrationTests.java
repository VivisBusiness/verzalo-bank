package com.verzalo.bank;

import java.util.UUID;

import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.cookie;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Testcontainers(disabledWithoutDocker = true)
class BankApiIntegrationTests {

	@Container
	private static final PostgreSQLContainer<?> POSTGRES =
			new PostgreSQLContainer<>("postgres:18.1-alpine");

	@Autowired
	private MockMvc mockMvc;

	@Autowired
	private ObjectMapper objectMapper;

	@Autowired
	private JdbcTemplate jdbcTemplate;

	@DynamicPropertySource
	static void configureDataSource(DynamicPropertyRegistry registry) {
		registry.add("spring.datasource.url", POSTGRES::getJdbcUrl);
		registry.add("spring.datasource.username", POSTGRES::getUsername);
		registry.add("spring.datasource.password", POSTGRES::getPassword);
		registry.add("SESSION_COOKIE_SECURE", () -> false);
	}

	@Test
	void healthAndCsrfEndpointsArePublic() throws Exception {
		mockMvc.perform(get("/actuator/health"))
				.andExpect(status().isOk());

		MvcResult csrfResult = mockMvc.perform(get("/api/auth/csrf"))
				.andExpect(status().isOk())
				.andExpect(cookie().exists("XSRF-TOKEN"))
				.andExpect(jsonPath("$.token").isNotEmpty())
				.andReturn();
		assertNotNull(csrfResult.getResponse().getCookie("XSRF-TOKEN"));
	}

	@Test
	void registeredUserGetsHashedPasswordAndVirtualStartingBalance() throws Exception {
		Csrf csrf = csrf();
		String email = "customer-" + UUID.randomUUID() + "@example.test";
		byte[] body = objectMapper.writeValueAsBytes(
				new RegisterBody("Cuenta de prueba", email, "Test-password-123"));
		MvcResult result = mockMvc.perform(withCsrf(post("/api/auth/register"), csrf)
						.contentType("application/json")
						.content(body))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.email").value(email))
				.andExpect(jsonPath("$.role").value("CUSTOMER"))
				.andExpect(jsonPath("$.canWrite").value(true))
				.andReturn();
		Session session = session(csrf, result);

		String passwordHash = jdbcTemplate.queryForObject(
				"SELECT password_hash FROM app_user WHERE email = ?",
				String.class,
				email);
		assertNotEquals("Test-password-123", passwordHash);
		mockMvc.perform(get("/api/accounts").session(session.httpSession()))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.summary.totalBalance.amount").value("10000000.00"))
				.andExpect(jsonPath("$.accounts.length()").value(2));
	}

	@Test
	void demoCanReadButAllMutationsAreForbiddenAndLogoutWorks() throws Exception {
		Csrf csrf = csrf();
		MvcResult login = mockMvc.perform(withCsrf(post("/api/auth/demo"), csrf))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.role").value("DEMO"))
				.andExpect(jsonPath("$.canWrite").value(false))
				.andReturn();
		Session session = session(csrf, login);

		String accountResponse = mockMvc.perform(get("/api/accounts").session(session.httpSession()))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.accounts.length()").value(2))
				.andReturn()
				.getResponse()
				.getContentAsString();
		mockMvc.perform(get("/api/transactions/recent").session(session.httpSession()))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(5));

		assertDemoWriteDenied(
				withCsrf(post("/api/transfers"), csrf).session(session.httpSession()));
		assertDemoWriteDenied(
				withCsrf(post("/api/payments"), csrf).session(session.httpSession()));
		assertDemoWriteDenied(
				withCsrf(post("/api/topups"), csrf).session(session.httpSession()));
		assertDemoWriteDenied(
				withCsrf(post("/api/beneficiaries"), csrf).session(session.httpSession()));
		assertDemoWriteDenied(
				withCsrf(patch("/api/profile"), csrf).session(session.httpSession()));
		assertDemoWriteDenied(
				withCsrf(put("/api/profile/password"), csrf).session(session.httpSession()));
		assertDemoWriteDenied(
				withCsrf(patch("/api/notifications/" + UUID.randomUUID() + "/read"), csrf)
						.session(session.httpSession()));
		assertDemoWriteDenied(
				withCsrf(delete("/api/profile"), csrf).session(session.httpSession()));

		String accountResponseAfter = mockMvc.perform(get("/api/accounts").session(session.httpSession()))
				.andExpect(status().isOk())
				.andReturn()
				.getResponse()
				.getContentAsString();
		assertEquals(accountResponse, accountResponseAfter);
		mockMvc.perform(withCsrf(post("/api/auth/logout"), csrf).session(session.httpSession()))
				.andExpect(status().isNoContent());
		mockMvc.perform(get("/api/accounts").session(session.httpSession()))
				.andExpect(status().isUnauthorized());
	}

	@Test
	void customerOperationUpdatesBalanceTransactionAndNotificationTogether() throws Exception {
		Csrf csrf = csrf();
		String email = "transfer-" + UUID.randomUUID() + "@example.test";
		MvcResult registration = mockMvc.perform(withCsrf(post("/api/auth/register"), csrf)
						.contentType("application/json")
						.content(objectMapper.writeValueAsBytes(
								new RegisterBody("Cliente", email, "Test-password-123"))))
				.andExpect(status().isCreated())
				.andReturn();
		Session session = session(csrf, registration);

		MvcResult accountsResult = mockMvc.perform(get("/api/accounts").session(session.httpSession()))
				.andExpect(status().isOk())
				.andReturn();
		JsonNode accounts = objectMapper.readTree(accountsResult.getResponse().getContentAsString());
		String checkingAccountId = accounts.path("accounts").get(0).path("id").asText();

		MvcResult beneficiaryResult = mockMvc.perform(withCsrf(post("/api/beneficiaries"), csrf)
						.session(session.httpSession())
						.contentType("application/json")
						.content(objectMapper.writeValueAsBytes(
								new BeneficiaryBody("Beneficiario", "Banco Verzalo", "Cuenta de prueba"))))
				.andExpect(status().isCreated())
				.andReturn();
		String beneficiaryId = objectMapper.readTree(
						beneficiaryResult.getResponse().getContentAsString())
				.path("id")
				.asText();

		mockMvc.perform(withCsrf(post("/api/transfers"), csrf)
						.session(session.httpSession())
						.contentType("application/json")
						.content(objectMapper.writeValueAsBytes(
								new TransferBody(checkingAccountId, beneficiaryId, "125.75"))))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.amount.amount").value("125.75"));
		mockMvc.perform(get("/api/accounts").session(session.httpSession()))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.summary.totalBalance.amount").value("9999874.25"));
		mockMvc.perform(get("/api/transactions/recent").session(session.httpSession()))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[0].kind").value("transfer"));
		mockMvc.perform(get("/api/notifications/unread-count").session(session.httpSession()))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.count").value(2));
	}

	@Test
	void customerCanPayServicesAndTopUpWithDecimalAmounts() throws Exception {
		Csrf csrf = csrf();
		String email = "operations-" + UUID.randomUUID() + "@example.test";
		Session session = registerCustomer(csrf, email);
		JsonNode accounts = objectMapper.readTree(
				mockMvc.perform(get("/api/accounts").session(session.httpSession()))
						.andExpect(status().isOk())
						.andReturn()
						.getResponse()
						.getContentAsString());
		String accountId = accounts.path("accounts").get(0).path("id").asText();

		mockMvc.perform(withCsrf(post("/api/payments"), csrf)
						.session(session.httpSession())
						.contentType("application/json")
						.content(objectMapper.writeValueAsBytes(
								new PaymentBody(accountId, "Electricidad", "REF-100", "45.50"))))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.amount.amount").value("45.50"));

		mockMvc.perform(withCsrf(post("/api/topups"), csrf)
						.session(session.httpSession())
						.contentType("application/json")
						.content(objectMapper.writeValueAsBytes(
								new TopUpBody(accountId, "Verzalo Mobile", "+15551234567", "20.25"))))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.amount.amount").value("20.25"));

		mockMvc.perform(get("/api/accounts").session(session.httpSession()))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.summary.totalBalance.amount").value("9999934.25"));
		mockMvc.perform(get("/api/transactions").param("kind", "TOP_UP")
						.session(session.httpSession()))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(1))
				.andExpect(jsonPath("$[0].kind").value("topup"));
		mockMvc.perform(get("/api/notifications/unread-count").session(session.httpSession()))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.count").value(3));
	}

	@Test
	void usersCannotReadAnotherUsersBeneficiaries() throws Exception {
		Csrf csrf = csrf();
		Session customer = registerCustomer(csrf, "isolated-" + UUID.randomUUID() + "@example.test");
		Session demo = loginDemo(csrf);

		mockMvc.perform(get("/api/beneficiaries").session(customer.httpSession()))
				.andExpect(status().isOk())
				.andExpect(content().json("[]"));
		mockMvc.perform(get("/api/beneficiaries").session(demo.httpSession()))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(3));
	}

	private void assertDemoWriteDenied(MockHttpServletRequestBuilder request) throws Exception {
		mockMvc.perform(request).andExpect(status().isForbidden());
	}

	private Session registerCustomer(Csrf csrf, String email) throws Exception {
		MvcResult result = mockMvc.perform(withCsrf(post("/api/auth/register"), csrf)
						.contentType("application/json")
						.content(objectMapper.writeValueAsBytes(
								new RegisterBody("Cliente", email, "Test-password-123"))))
				.andExpect(status().isCreated())
				.andReturn();
		return session(csrf, result);
	}

	private Session loginDemo(Csrf csrf) throws Exception {
		MvcResult result = mockMvc.perform(withCsrf(post("/api/auth/demo"), csrf))
				.andExpect(status().isOk())
				.andReturn();
		return session(csrf, result);
	}

	private Csrf csrf() throws Exception {
		MvcResult result = mockMvc.perform(get("/api/auth/csrf"))
				.andExpect(status().isOk())
				.andReturn();
		return new Csrf(
				result.getResponse().getCookie("XSRF-TOKEN"),
				objectMapper.readTree(result.getResponse().getContentAsString())
						.path("token").asText());
	}

	private static Session session(Csrf csrf, MvcResult result) {
		MockHttpSession httpSession = (MockHttpSession) result.getRequest().getSession(false);
		assertNotNull(httpSession);
		return new Session(csrf.cookie(), httpSession);
	}

	private static MockHttpServletRequestBuilder withCsrf(
			MockHttpServletRequestBuilder request,
			Csrf csrf) {
		return request.cookie(csrf.cookie()).header("X-XSRF-TOKEN", csrf.token());
	}

	private record Csrf(Cookie cookie, String token) {
	}

	private record Session(Cookie csrfCookie, MockHttpSession httpSession) {
	}

	private record RegisterBody(String name, String email, String password) {
	}

	private record BeneficiaryBody(String name, String bankName, String accountAlias) {
	}

	private record TransferBody(String accountId, String beneficiaryId, String amount) {
	}

	private record PaymentBody(String accountId, String serviceName, String reference, String amount) {
	}

	private record TopUpBody(String accountId, String carrier, String phone, String amount) {
	}
}
