# Comperio site: instructions for agents

The marketing site for Comperio (the company) and Vantage (its WordPress
attribution plugin). Astro 5, static, SCSS. Read `README.md` for where things
live. This repo is **public**: nothing private goes in it (pricing, business
plans, customer names, personal details, credentials).

## How work ships

1. Work on a branch, never on `main`. Open a pull request into `main`.
2. Before pushing, run:
   ```sh
   npm run build && npm run check
   ```
   CI runs the same thing (`.github/workflows/pages.yml`, job `check`) with
   `BASE_PATH=/throughline`. It is a required check: a failing pull request
   can't merge.
3. The owner reviews and merges. Don't merge your own pull request.
4. A merge to `main` publishes to GitHub Pages:
   https://endurain.github.io/throughline/ (getcomperio.com once its DNS is set;
   see the comment at the top of the workflow).

## When something bad reaches the live site

1. Find the merged pull request that caused it and use GitHub's **Revert**
   button on it (or `gh pr revert`, or a new branch with `git revert`). That
   opens a pull request undoing the change.
2. The check runs; the owner merges; the site redeploys from `main` in about a
   minute. Confirm the live page.
3. Then fix forward in a normal pull request.

Never `git reset` or force-push `main` to undo something: it's protected
against that, and a revert keeps history and everyone's copies intact.

If the check fails on a content rule, fix the wording. Don't loosen
`scripts/check-site.mjs` to get a pass; change a rule only when the owner asks,
and say so in the pull request.

## Links

The site may be served under a base path. Every internal link and asset goes
through `url()` from `src/lib/url.ts` (Button and Card do this for their
`href`). A plain `href="/about"` breaks on GitHub Pages; the check catches it.
Names, nav and CTA destinations live only in `src/config/site.ts`.

## Content rules (from the owner's brief; the check enforces most)

- **No pricing anywhere.** No dollar figures for the audit, Vantage or anyone
  else. Pricing is shared off-site, on a call or in a proposal.
- Plain, technical, honest. No hype words, no em dashes.
- Privacy wording: "pseudonymous", never "anonymous". Say "we don't store email
  addresses".
- Without consent, counts are visits, not people: never "unique visitors". No
  "100% of visitors" or "every conversion".
- Form credit without consent relies on legitimate interest and is not
  lawyer-confirmed: never call it GDPR compliant; present "Count only" as the
  conservative setting.
- Don't name cookie banners (not tested with specific ones). Name only the
  tested form plugins: Contact Form 7, Ninja Forms, Fluent Forms, Elementor.
- Describe Vantage as it is now: early, a WordPress plugin. Don't imply a
  mature hosted product, and don't publish features that aren't built.
- Don't tell customer or employer stories the owner hasn't approved for the site.

## Owner decisions: don't invent these

Leave the placeholders and flag them in the pull request instead:

- founder name and story (`site.owner` is "Owner Name"; the check warns)
- pronunciation respelling in the home hero
- CTA destinations (`links` in `src/config/site.ts`: contact form or scheduler)
- availability wording for Vantage
- Labs posts: agents may draft them as `draft: true`; the owner publishes
