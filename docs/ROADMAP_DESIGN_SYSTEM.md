# Roadmap Hub design system

The roadmap pages share a semantic token layer in `assets/roadmap-tokens.css`.

## Principles

- Preserve each roadmap's connected-node map, branches, phase layout, and page identity.
- Use shared semantic tokens for common surfaces, text, spacing, typography, shape, elevation, and interaction.
- Keep each roadmap's accent color configurable. The shared accent token falls back to the established lime accent.
- Prefer scoped component styles over broad element selectors.
- Do not introduce a new global reset or override roadmap-specific node geometry.
- Respect keyboard focus and the user's reduced-motion preference.

## Token groups

- `--rh-page`, `--rh-surface`, `--rh-surface-raised`
- `--rh-border`, `--rh-border-soft`
- `--rh-text`, `--rh-muted`, `--rh-quiet`, `--rh-accent`
- `--rh-font-sans`, `--rh-font-mono`, `--rh-text-*`
- `--rh-space-*`
- `--rh-radius-*`, `--rh-content-width`, `--rh-nav-height`, `--rh-shadow-panel`
- `--rh-focus-*`, `--rh-motion-*`

## Adoption rule

The token stylesheet is loaded after each roadmap's existing styles so the common accessibility baseline is available everywhere. This first adoption intentionally does not restyle map nodes, phase geometry, drawers, or page-specific components. Those should be migrated in small, visually checked groups rather than through a blanket override.
