# Comperio brand assets

From the owner's brand kit (2026-12-04). Favicons and app icons are in
`public/`; `src/components/Logo.astro` inlines the logo.

- `comperio-logo.svg`: the wordmark (Inter ExtraBold, traced). Fill is
  `currentColor`: navy `#122A3F` on light, salt `#F6F5F2` on navy.
  `-navy` / `-salt` are fixed-color copies.
- `comperio-mark.svg` (`-navy`, `-salt`): the C alone. Only where the full name
  won't fit: below ~16px cap height.
- `comperio-tile.svg`: the C on a rounded navy tile (avatar, app icon).

Rules:
- The point in the C is always orange `#C2561F`. Don't recolor it or rebuild it
  in CSS; it is part of the vector.
- Clear space: at least half the cap height on all sides.
- Never a period after "Comperio".
- The orange point is the one brand flourish. Reuse it rarely (a section
  marker, a bullet, the end of a key line).
- Type: Inter for everything (self-hosted, `@fontsource-variable/inter`).
- Colors: salt `#F6F5F2`, navy `#122A3F`, deep navy `#0C1E2E`, orange
  `#C2561F`, hairline `#D9D6CF`, muted `#6B7683`. The muted gray is 4.24:1 on
  salt, under the 4.5:1 minimum for small text, so body copy keeps the site's
  darker `$gray-600`.
