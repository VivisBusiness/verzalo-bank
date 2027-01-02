# Verzalo Bank API

Java 21 and Spring Boot 4.2.1 modular monolith for the Verzalo Bank frontend.

## Requirements

- Java 21
- No global Maven installation is needed; use the included Maven Wrapper.

## Run and test

```powershell
.\mvnw.cmd test
$env:SESSION_COOKIE_SECURE = "false"
.\mvnw.cmd spring-boot:run
```

The local HTTP override is only for development. HTTPS deployments should keep
`SESSION_COOKIE_SECURE=true` (the default).

## Initial endpoints

- `GET /actuator/health` — public health status.
- `GET /api/auth/csrf` — obtain a CSRF token and the readable `XSRF-TOKEN`
  cookie required for subsequent unsafe requests.
- `/swagger-ui.html` — API documentation.
- `/v3/api-docs` — OpenAPI document.

All other application endpoints require authentication. CSRF protection is
enabled for unsafe HTTP methods.

The API listens on `PORT` when set, otherwise on port `8080`.
