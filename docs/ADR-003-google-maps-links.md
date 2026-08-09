# ADR-003: Google Maps Links

**Status:** Accepted
**Date:** 2026-08-09

## Context

Every itinerary location needs a map link for easy navigation. The source PDF
contains one explicit link (hotel). Other places have no coordinates.

## Decision

- Use the hotel's exact link from the PDF.
- For all other places, auto-generate a Google Maps **search** URL via
  `https://maps.google.com/?q=<encoded place name>`.
- Choose a recognizable canonical name (e.g., "Pura Luhur Uluwatu") rather than
  the informal name in the PDF.

## Consequences

- No external API or API key needed.
- Search-based links open the correct place in most cases; a few spots could
  resolve to the wrong POI if names are ambiguous. Acceptable trade-off for zero setup.
