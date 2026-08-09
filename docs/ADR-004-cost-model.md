# ADR-004: Cost Model

**Status:** Accepted
**Date:** 2026-08-09

## Context

The itinerary PDF lists cost estimates in two forms: fixed (e.g., bus Rp4.000,
entrance Rp30.000) and ranges (e.g., dinner Rp25.000–80.000). The site must show
per-activity costs and per-day / trip totals.

## Decision

Model each cost as `{ min, max }` (max optional). Totals sum `min`s and `max`s
separately and are displayed as a range when they differ:

- single: `Rp4.000`
- range: `±Rp149.000–Rp204.000`

Format numbers with the Indonesian thousands separator (`.`) via
`Number.prototype.toLocaleString("id-ID")`. Costs of Rp0 are labeled "Gratis".

## Consequences

- Totals are honest ranges rather than fake precise numbers.
- Adding a cost later is a one-field change in the data array in `app.js`.
