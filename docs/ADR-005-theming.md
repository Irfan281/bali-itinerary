# ADR-005: Theming

**Status:** Accepted
**Date:** 2026-08-09

## Context

Notion-like clean design requested, with the option of light and dark mode.

## Decision

Use CSS custom properties with a `data-theme` attribute on `<html>`:

- **Light:** warm paper `#fafaf7`, ink `#2f2d28`.
- **Dark:** charcoal `#1b1b19`, ink `#eceae3`.
- **Accent:** ocean blue (`#1669a8` light, `#4f9ad6` dark).

On first visit the theme follows `prefers-color-scheme`; the toggle overrides
and persists the choice. `meta theme-color` updates to match for mobile chrome.

## Consequences

- Single source of truth for all colors; both themes share the same component shapes.
- Toggle state survives reloads via `localStorage`.
