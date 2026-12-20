# FLAME ON — THE FIRELINE (Pitch Presentation)

Standalone, offline-capable interactive hackathon pitch presentation for **FLAME ON: THE FIRELINE**.

## Architecture Boundary

This presentation website is completely independent from the live FLAME ON application:
- No backend, database, or external API calls.
- All fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`) are bundled locally via `@fontsource`.
- Section 04 provides an illustrative conceptual canvas model clearly distinguished from the production engine.
- Section 08 provides a dedicated **Live Implementation Handoff** screen for manually switching (`Alt + Tab`) to the separate running FLAME ON application.

## Controls

| Key | Action |
|---|---|
| `Right Arrow` | Next section |
| `Left Arrow` | Previous section |
| `Space` | Pause / resume animations |
| `F` | Toggle fullscreen |
| `Escape` | Exit fullscreen |

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```
