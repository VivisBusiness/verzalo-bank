# ADR 0001: Backend foundation

- **Status:** Accepted
- **Context:** The dashboard needs a Java backend while the frontend is already
  maintained independently. Java 21 is installed; Maven is not.
- **Alternatives:** Install Maven globally, hand-maintain an initial Spring
  project, or generate the initial Maven project and include its wrapper.
- **Decision:** Use a modular monolith on Spring Boot 4.2.1 with Java 21 and the
  Maven Wrapper. Keep auth, accounts, transactions, beneficiaries,
  notifications, and shared code in separate packages. Use Spring Security
  sessions, CSRF cookie/header protection, Problem Details, Actuator health,
  and springdoc OpenAPI as the foundation.
- **Consequences:** Builds are repeatable without a global Maven install.
  Session cookies are HttpOnly and Secure by default; local HTTP development
  must explicitly set `SESSION_COOKIE_SECURE=false`. The CSRF cookie is
  intentionally readable by the frontend and is not an authentication
  credential. Domain endpoints and persistence are deferred to later phases.
