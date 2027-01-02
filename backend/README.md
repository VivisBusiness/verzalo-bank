# Verzalo Bank API

Java 21 and Spring Boot 4.2.1 modular monolith for the Verzalo Bank frontend.

## Requirements

- Java 21
- Docker Desktop for the containerized local stack and Testcontainers tests
- No global Maven installation; use the included Maven Wrapper

## Run the complete local stack

From `backend/` in PowerShell:

```powershell
$env:DB_PASSWORD = "choose-a-local-password"
docker compose up --build
```

Docker starts PostgreSQL and the API. Flyway creates the schema automatically,
and the API seeds the read-only demo account at startup. The frontend dev server
proxies `/api` to `http://localhost:8080`. PostgreSQL is exposed on host port
`5433` to avoid conflicting with a local PostgreSQL installation.

The database volume persists when the services stop. Use `docker compose down`
to stop the services; do not remove the volume unless you intentionally want to
reset local data.

To run the API outside Docker, start a PostgreSQL database named `verzalo_bank`
with user `verzalo`, then run:

```powershell
$env:DB_PASSWORD = "your-local-database-password"
$env:SESSION_COOKIE_SECURE = "false"
.\mvnw.cmd spring-boot:run
```

The local HTTP override is only for development. HTTPS deployments should keep
`SESSION_COOKIE_SECURE=true` (the default).

## Test

```powershell
.\mvnw.cmd test
```

PostgreSQL integration tests use Testcontainers. Docker must be running for
those tests; without Docker, Maven reports them as skipped.

## Endpoints

- `GET /actuator/health` — public health status.
- `GET /api/auth/csrf` — obtain a CSRF token and the readable `XSRF-TOKEN`
  cookie required for subsequent unsafe requests.
- `POST /api/auth/register`, `/login`, `/demo`, `/logout` — session authentication.
- `GET /api/accounts`, `/api/transactions`, `/api/dashboard/summary` — financial data.
- `/api/beneficiaries`, `/api/notifications`, `/api/profile` — user-specific data.
- `POST /api/transfers`, `/api/payments`, `/api/topups` — simulated operations for
  registered users; demo writes return `403 Forbidden`.
- `/swagger-ui.html` — API documentation.
- `/v3/api-docs` — OpenAPI document.

Financial operations are simulations only; they do not contact banks or payment
providers. The server scopes private data to the authenticated user and checks
authorization on every operation. CSRF protection is enabled for unsafe HTTP
methods.

The API listens on `PORT` when set, otherwise on port `8080`.
