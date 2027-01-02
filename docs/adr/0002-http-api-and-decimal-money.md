# ADR 0002: HTTP repositories and decimal money strings

## Context

Dashboard values were supplied by frontend mocks. The API returns monetary
amounts as decimal strings with an explicit currency; the existing UI models
used integer `number` values in minor units.

## Alternatives

- Keep mocks as the active source of data.
- Call the API directly from each component.
- Use feature-scoped API adapters and map backend DTOs into presentation models.
- Convert API money strings to JavaScript `number`.

## Decision

Use typed HTTP repositories selected through feature injection tokens. Feature
data-access mappers convert API DTOs before UI components see them. Keep money
as decimal strings for formatting and use `BigInt` only for exact chart
coordinate ratios; never convert currency amounts to floating point.

## Consequences

The app requires the API for authenticated data and presents loading, empty, and
error states per feature. Angular's same-origin XSRF support is used with the
development proxy. There is no active financial mock provider in the app.
