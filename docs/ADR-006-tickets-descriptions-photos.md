# ADR-006: Tickets, Place Descriptions & Photo Galleries

**Status:** Accepted
**Date:** 2026-08-09

## Context

The trip members need quick access to the 4 reservation documents (flight,
hotel, Kecak, Toya Devasya), want to understand what each place is, and want to
"see" the places before arriving.

## Decision

Extend the activity data model with three optional fields:

- **`ticket`** — `{href, label}` link to a Google Drive document. Rendered as a
  highlighted button in the activity action row. Flight ticket appears on both
  departure (Day 1) and return (Day 4).
- **`desc`** — 1–2 sentence Indonesian description of the place/activity,
  researched from official sites & guides (e.g., Toya Devasya pool temps,
  Akasa cloud-sea window, Warung Makan Nikmat's prasmanan format).
- **`photos`** — exactly 5 image URLs per place.

Description, photos and side-notes are shown together in one **"Info & Foto"**
collapsible per place, replacing the old standalone "Catatan" toggle.

## Image sourcing

- **Wikimedia Commons** (8 places): URLs chosen by descriptive filename; hotlinkable, stable.
- **Pexels** (4 places: dinner, Toya Devasya, Bali Bohemia, Goutama): IDs pulled
  from Pexels search results for the venue. **Best-effort** — the author cannot
  visually verify image content (model limitation). Swappable via `app.js`.

All 60 URLs verified reachable (HTTP 200). Thumbnails are `960px` (Commons) /
`w=900` (Pexels), lazy-loaded.

## Consequences

- Each place row stays clean: one "Info & Foto" toggle expands description, gallery and notes.
- If a Pexels photo is off-topic, editing one URL in `app.js` fixes it.
- Photo grid is 1 hero image + 2×2 grid (2 columns on mobile).
