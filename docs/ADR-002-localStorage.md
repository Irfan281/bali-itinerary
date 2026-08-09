# ADR-002: Data Persistence via localStorage

**Status:** Accepted
**Date:** 2026-08-09

## Context

The tracker must remember which activities are checked off. The trip has two
users (the owner and a friend). No accounts, no server, free hosting wanted.

## Decision

Persist check-off state in the browser `localStorage` under the key
`bali-itinerary-2026`. Theme preference under `bali-itinerary-theme`.

## Consequences

- Progress survives page reloads and device reboots on the same browser/device.
- Progress is **not shared** between phones. Each traveler tracks locally. This was explicitly chosen over a real-time DB.
- Clearing site data resets the tracker; a "Reset progres" button exists for manual resets.
