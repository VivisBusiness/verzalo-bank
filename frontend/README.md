# Verzalo Bank — Frontend

Responsive banking dashboard built with Angular 22 and strict TypeScript. The
dashboard and account, transaction, beneficiary, notification, profile, and
simulated-operation screens load user-specific data from the Spring API.

## Requirements

- Node.js compatible with Angular CLI 22
- npm 11
- The backend and PostgreSQL running for authenticated data

## Run locally

1. Start the API and PostgreSQL from `backend/`:

   ```powershell
   $env:DB_PASSWORD = "choose-a-local-password"
   docker compose up --build
   ```

2. From `frontend/`, install dependencies and start Angular:

   ```powershell
   npm install
   npm start
   ```

3. Open <http://localhost:4200/>. Register a customer account or choose
   **Entrar como demo**. The Angular development server proxies `/api` and
   `/actuator` to `http://localhost:8080`.

Registered accounts receive a virtual USD 10,000,000.00 current-account balance.
The demo account is read-only: it can view, search, filter, and export data, but
all financial and profile writes are disabled and rejected by the API.
Transfers, service payments, and mobile top-ups are simulated and persisted in
the local database; no external bank or payment provider is contacted.

## Deploy

`render.yaml` provisions the API from `backend/Dockerfile`. In Render, set
`DATABASE_URL` to the Neon JDBC URL (include `?sslmode=require`) and configure
`DB_USERNAME` and `DB_PASSWORD` as environment variables.

Deploy `frontend/` as the Vercel project root and set `BACKEND_API_URL` to the
Render API origin without a trailing slash. `vercel.json` sends `/api/*` to that
origin while keeping browser requests same-origin for session and CSRF cookies.

## Available scripts

| Command                     | Description                                              |
| --------------------------- | -------------------------------------------------------- |
| `npm start`                 | Starts Angular in development mode.                      |
| `npm run build`             | Creates a production build in `dist/frontend/`.          |
| `npm run watch`             | Continuously builds using the development configuration. |
| `npm test -- --watch=false` | Runs the unit tests once.                                 |
| `npm run lint`              | Lints TypeScript and Angular templates with ESLint.      |
| `npm run e2e`               | Runs the Playwright end-to-end tests.                     |

For the first e2e run, install Chromium:

```powershell
npx playwright install chromium
npm run e2e
```

## Code organization

```text
src/app/
├── core/auth/                 # Session API, signal store, and route guards
├── features/
│   ├── accounts/              # Account DTO, API adapter, mapper, and views
│   ├── auth/                  # Registration, login, and demo entry
│   ├── beneficiaries/         # Beneficiary API, store, and CRUD screen
│   ├── dashboard/             # Dashboard API adapters, stores, and widgets
│   ├── notifications/         # Notification API, unread count, and screen
│   ├── profile/               # Profile and security screens
│   └── transactions/          # Transaction filters and simulated operations
├── layout/                    # App shell, sidebar, and topbar
└── shared/                    # UI primitives, DTO types, and utilities
```

Feature API adapters are connected through repository injection tokens. Backend
DTOs are mapped to UI models before they reach presentational components.
Amounts stay decimal strings; the chart converts exact integer minor units to
pixel coordinates with `BigInt`, without floating-point money arithmetic.

## Build and quality checks

```powershell
npm run build
npm run lint
npm test -- --watch=false
npm run e2e
```

The production build enforces the budgets configured in `angular.json`.
Architecture decisions are recorded in `docs/adr/`.
