# Comperio site (getcomperio.com)

Astro (static) + SCSS. Labs posts are Markdown in `src/content/labs/`.

```sh
npm install
npm run dev      # http://localhost:4321 (drafts visible)
npm run build    # outputs dist/ (drafts excluded)
```

## Where things live

- Names, nav, CTA destinations: `src/config/site.ts`
- Palette, type, spacing: `src/styles/_tokens.scss` (auto-injected into every SCSS block)
- Components: `src/components/` (Header, Footer, Logo, Button, Card, Section, Hero, PostCard)
- Brand: logo SVGs and usage rules in `src/assets/brand/` (README), favicons in `public/`
- Layouts: `src/layouts/` (BaseLayout, PostLayout)
- Labs schema: `src/content.config.ts`

## Labs post frontmatter

```yaml
title: Required
description: Required
date: 2026-11-12
author: Optional, defaults to owner in site config
tags: [attribution, teardown]
heroImage: /images/labs/example.png   # optional, file in public/
draft: false                          # true = dev only
```

## Checks and deploy

```sh
npm run build && npm run check   # broken links, content rules from the brief
```

`.github/workflows/pages.yml` runs the same check on every pull request (required to merge) and publishes `main` to GitHub Pages at https://endurain.github.io/throughline/. Internal links go through `url()` in `src/lib/url.ts` so they work under that base path. Agents: see `CLAUDE.md`.

To move to getcomperio.com (GitHub Pages or Cloudflare Pages), set `SITE_URL=https://getcomperio.com` and `BASE_PATH=/` in the build. Cloudflare Pages: preset Astro, build `npm run build && npm run check`, output `dist`, `NODE_VERSION=22`.
