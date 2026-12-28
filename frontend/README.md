# Verzalo Bank — Frontend

A responsive banking dashboard built with Angular 22, strict TypeScript, and standalone
components. The interface includes mobile-friendly navigation, an accessible financial
summary chart, accounts, recent transactions, beneficiaries, and security and app
download widgets.

The current data is for demonstration purposes and is provided through replaceable mock
repositories. There is no API integration or real transfer or payment functionality;
those routes display placeholder screens.

## Requirements

- Node.js compatible with Angular CLI 22.
- npm 11 (declared in `package.json`).

## Install and run

From this directory (`frontend`):

```bash
npm install
npm start
```

Open <http://localhost:4200/>. The development server reloads the application when
source files change.

## Available scripts

| Command                     | Description                                              |
| --------------------------- | -------------------------------------------------------- |
| `npm start`                 | Starts Angular in development mode.                      |
| `npm run build`             | Creates a production build in `dist/frontend/`.          |
| `npm run watch`             | Continuously builds using the development configuration. |
| `npm test -- --watch=false` | Runs the Vitest unit tests once.                         |
| `npm run lint`              | Lints TypeScript and Angular templates with ESLint.      |
| `npm run e2e`               | Runs the end-to-end tests with Playwright.               |

For the first e2e run, install Chromium:

```bash
npx playwright install chromium
npm run e2e
```

Playwright automatically starts the local Angular server if one is not already
available.

## Code organization

```text
src/
├── app/
│   ├── app.config.ts               # Application configuration and initialization
│   ├── app.routes.ts               # Routes, lazy loading, and mock providers
│   ├── features/
│   │   ├── accounts/
│   │   │   ├── data-access/        # Account DTOs, mapper, repository, and store
│   │   │   ├── models/             # Account and summary models
│   │   │   └── ui/                 # Account presentation components
│   │   ├── dashboard/
│   │   │   ├── data-access/        # Data, mappers, repositories, and stores
│   │   │   ├── feature/            # DashboardPage and widget composition
│   │   │   ├── models/             # Summary and widget models
│   │   │   └── ui/                 # Hero, chart, actions, and widgets
│   │   └── transactions/
│   │       ├── data-access/        # Transaction DTOs, mapper, repository, and store
│   │       ├── models/             # Discriminated transaction model
│   │       └── ui/                 # Transaction list and rows
│   ├── layout/
│   │   ├── app-shell/              # Shared layout and mobile drawer
│   │   ├── sidebar/                # Side navigation
│   │   └── topbar/                 # Search, notifications, and user menu
│   └── shared/
│       ├── ui/                     # Avatar, button, card, icon, skeleton, etc.
│       └── utils/                  # Currency formatting and money types
├── styles.scss                     # Global design tokens and styles
└── index.html                      # Root document (Spanish locale)

e2e/                                # Playwright user flows
docs/adr/                           # Architecture decision records (ADRs)
```

Each feature keeps its DTOs and mappers in `data-access`; presentational components
receive models rather than DTOs. Repositories are provided through `InjectionToken`,
so mock implementations can be replaced with API adapters.

Amounts are represented as integer minor units with an associated currency. Demo
balances and totals are supplied by the mock repositories; the interface does not
calculate financial totals.

## Build and quality checks

```bash
npm run build
npm run lint
npm test -- --watch=false
npm run e2e
```

The production build enforces the budgets configured in `angular.json`. Key design and
architecture decisions are recorded in `docs/adr/`.

## Code generation

Use Angular CLI through npm:

```bash
npm run ng -- generate component component-name
npm run ng -- generate --help
```
