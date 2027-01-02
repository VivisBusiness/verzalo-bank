package com.verzalo.bank.core.security;

import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.MockMvc;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.cookie;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class SecurityConfigurationTests {

	@Autowired
	private MockMvc mockMvc;

	@Test
	void healthEndpointIsPublic() throws Exception {
		mockMvc.perform(get("/actuator/health"))
				.andExpect(status().isOk());
	}

	@Test
	void applicationEndpointsRequireAuthentication() throws Exception {
		mockMvc.perform(get("/api/accounts"))
				.andExpect(status().isUnauthorized());
	}

	@Test
	void csrfEndpointIssuesReadableCookieAndToken() throws Exception {
		mockMvc.perform(get("/api/auth/csrf"))
				.andExpect(status().isOk())
				.andExpect(cookie().exists("XSRF-TOKEN"))
				.andExpect(jsonPath("$.token").isNotEmpty());
	}

	@Test
	void unsafeRequestsWithoutCsrfTokenAreRejected() throws Exception {
		mockMvc.perform(post("/api/auth/csrf"))
				.andExpect(status().isForbidden());
	}

	@Test
	void csrfCookieAndHeaderAllowUnsafeRequestThroughCsrfFilter() throws Exception {
		MvcResult csrfResult = mockMvc.perform(get("/api/auth/csrf"))
				.andExpect(status().isOk())
				.andReturn();
		Cookie csrfCookie = csrfResult.getResponse().getCookie("XSRF-TOKEN");

		assertNotNull(csrfCookie);
		mockMvc.perform(post("/api/auth/csrf")
						.cookie(csrfCookie)
						.header("X-XSRF-TOKEN", csrfCookie.getValue()))
				.andExpect(status().isMethodNotAllowed());
	}
}
