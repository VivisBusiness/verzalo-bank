
# Verzalo Bank

**Digital Banking Platform**

Verzalo Bank is a fictional digital banking platform built as a full-stack software engineering project. Its purpose is to simulate a modern digital banking experience while applying professional development practices, modern frontend architecture, security principles, and software engineering best practices.

> **Disclaimer:** This project is for educational and portfolio purposes only. It is not a real financial institution and does not provide real banking services or handle real money.

---

## Project Vision

Build a modern, responsive, and user-friendly digital banking platform where customers can manage their simulated financial products and perform basic banking operations.

The project will be developed progressively, following a business-driven approach:

**Business Analysis → User Stories → Business Rules → UI/UX Design → Development → Testing**

---

## Main Features

The platform will progressively include:

- User registration and authentication.
- Customer dashboard.
- Bank account management.
- Balance and transaction inquiries.
- Beneficiary management.
- Simulated bank transfers.
- Transaction history and filtering.
- Notifications.
- Administrative management.
- Security and access control.

---

## Technology Stack

### Frontend
- Angular
- TypeScript
- RxJS
- Angular Signals
- SCSS
- Angular Material (if appropriate)

### Backend
- NestJS
- Node.js
- REST API

### Database
- PostgreSQL

### Development Tools
- Git and GitHub
- Visual Studio Code
- Postman
- Swagger / OpenAPI
- Figma

*Technologies and versions may evolve as the project develops.*

---

## Project Architecture

The repository follows a monorepo structure with independent frontend and backend applications.

```text
verzalo-bank/
│
├── frontend/          # Angular application
│
├── backend/           # NestJS REST API
│
├── docs/              # Project documentation
│   ├── 01-product-vision.md
│   ├── 02-glossary.md
│   ├── 03-functional-requirements.md
│   ├── 04-user-stories.md
│   ├── 05-business-rules.md
│   ├── 06-ui-ux.md
│   ├── 07-architecture.md
│   └── 08-api-documentation.md
│
├── .gitignore
└── README.md
```

### Application Communication

The Angular frontend communicates with the NestJS backend through REST APIs using HTTP requests and JSON responses.

Each application has its own dependencies, configuration, development environment, and execution process.

---

## Development Approach

The project follows an incremental development strategy.

Each feature will go through the following stages:

1. Business context and analysis.
2. Functional requirements.
3. User stories and acceptance criteria.
4. Business rules and validations.
5. UI/UX design.
6. Technical analysis and implementation.
7. Automated testing.
8. Code review and continuous improvement.

---

## Learning Objectives

- Apply modern Angular features and architecture patterns.
- Master reactive programming with RxJS and Signals.
- Build reusable and maintainable components.
- Implement scalable frontend structures.
- Integrate REST APIs.
- Understand authentication and web security.
- Apply testing strategies.
- Improve application performance and accessibility.
- Understand backend development and database integration.
- Apply professional Git workflows and software engineering practices.

---

## Project Status

**In development — Initial setup**

The project will be built progressively, starting with the frontend foundation and the first functional modules.

---

## License

This project is developed for educational and portfolio purposes.