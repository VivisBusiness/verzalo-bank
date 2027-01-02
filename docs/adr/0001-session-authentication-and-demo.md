# ADR 0001: Session authentication and read-only demo

## Context

The Angular application and Spring API need authenticated access while keeping
session credentials out of browser storage. A demo account is available for
exploration but must not perform writes.

## Alternatives

- Store bearer tokens in browser storage.
- Use a server-side session with an HttpOnly cookie and CSRF protection.
- Make the demo account a normal writable customer.

## Decision

Use the Spring session cookie, with CSRF tokens for unsafe requests. The browser
keeps no session token in local storage. The demo principal has a read-only role;
the frontend disables mutations and the backend independently rejects them.
Public registration creates a writable customer with virtual funds.

## Consequences

Local development proxies `/api` through Angular to preserve same-origin cookie
and CSRF behavior. Production must route `/api` through the frontend origin to
the deployed API. The server remains the authority for authorization.
