# ADR-001: Static Single-Page Site

**Status:** Accepted
**Date:** 2026-08-09

## Context

The user wants a simple, mobile-friendly itinerary tracker for a 4-day Bali trip
(15–18 Aug 2026) shared with a friend. Requirements: clean Notion-like look,
per-activity check-offs, progress bars, Google Maps links per place, cost
estimates, and light/dark themes. No backend or user accounts wanted.

## Decision

Build a **static single-page site** (one `index.html` + `style.css` + `app.js`,
no build step). Host on GitHub Pages.

## Consequences

- Zero build tooling; instant load; trivially hackable to edit the itinerary data in `app.js`.
- Persistence is per-device via `localStorage` — each traveler tracks their own progress. No live sync between phones.
- Adding features later (e.g., a real backend) requires a rewrite, which is acceptable for scope.
