// Checks the built site (dist/) before it ships. Run after `npm run build`:
//   npm run check            (or: BASE_PATH=/throughline npm run check)
//
// Fails (exit 1) on:
//   - an internal link or asset that doesn't resolve to a built file, or a
//     #fragment with no matching id on the target page
//   - a content rule from the site brief broken in the visible text:
//     pricing, em dashes, "anonymous" (outside "not anonymous"), "100%",
//     "unique visitors", "every conversion", "GDPR compliant", named cookie
//     banners or caching plugins
// Warns (no failure) on placeholders still waiting for the owner.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const BASE = (process.env.BASE_PATH || '/').replace(/\/$/, '');

const RULES = [
  { re: /[$€£]\s?\d/, why: 'pricing: no dollar figures anywhere' },
  { re: /\d\s?(USD|EUR|GBP)\b|\bper month\b|\/mo\b/i, why: 'pricing: no prices anywhere' },
  { re: /—/, why: 'no em dashes' },
  { re: /100\s?%/, why: 'no "100%" claims' },
  { re: /\bunique visitors?\b/i, why: 'counts are visits, not people' },
  { re: /\bevery (conversion|visitor)\b/i, why: 'no "every conversion / visitor" claims' },
  { re: /\bGDPR[- ]compliant\b/i, why: 'form credit without consent is not lawyer-confirmed', claimsOnly: true },
  { re: /\b(Complianz|CookieYes|Cookiebot|OneTrust|Termly|Iubenda|Osano|Usercentrics)\b/i, why: "don't name cookie banners" },
  { re: /\b(WP Rocket|LiteSpeed)\b/i, why: "don't name caching plugins in a claim" },
];
// "anonymous" is allowed only when the sentence denies it ("not anonymous").
const ANON = { re: /\banonymous\b/i, why: '"pseudonymous", never "anonymous"' };
const WARN = [/\bOwner Name\b/, /\bTODO\b/, /\bTBD\b/, /\blorem ipsum\b/i];

const files = (dir) =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]));
const html = files(DIST).filter((f) => f.endsWith('.html'));

const decode = (s) =>
  s.replace(/&mdash;/g, '—').replace(/&#8212;|&#x2014;/gi, '—').replace(/&nbsp;/g, ' ').replace(/&copy;/g, '\u00a9').replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&lsquo;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const visibleText = (src) =>
  decode(
    src.replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ')
      // attributes people read: alt, title, meta description
      .replace(/<[^>]*?\b(?:alt|title|content)="([^"]*)"[^>]*>/gi, ' $1 ')
      .replace(/<[^>]+>/g, ' ')
  ).replace(/\s+/g, ' ');

// The built file a site path points at, or null.
const target = (path) => {
  if (BASE && !(path === BASE || path.startsWith(BASE + '/'))) return null;
  const p = decodeURI(path.slice(BASE.length)) || '/';
  for (const c of [p, join(p, 'index.html'), p + '.html']) {
    const f = join(DIST, c);
    if (existsSync(f) && statSync(f).isFile()) return f;
  }
  return null;
};
const ids = (src) => new Set([...src.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));

const errors = [];
const warnings = [];
for (const file of html) {
  const src = readFileSync(file, 'utf8');
  const name = relative(DIST, file);

  for (const [, attr, ref] of src.matchAll(/\b(href|src)="([^"]*)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|\/\/)/.test(ref) || ref === '') continue;
    const [path, frag] = ref.split('#');
    let page = file;
    if (path) {
      if (!path.startsWith('/')) { errors.push(`${name}: relative ${attr} "${ref}" (use url() from src/lib/url.ts)`); continue; }
      page = target(path);
      if (!page) { errors.push(`${name}: ${attr} "${ref}" doesn't resolve${BASE ? ` (base ${BASE})` : ''}`); continue; }
    }
    if (frag && page.endsWith('.html') && !ids(readFileSync(page, 'utf8')).has(frag)) {
      errors.push(`${name}: link "${ref}" has no id="${frag}" on its page`);
    }
  }

  const text = visibleText(src);
  const sentences = text.split(/(?<=[.!?])\s+/);
  for (const { re, why, claimsOnly } of RULES) {
    // claimsOnly: a question ("Is it GDPR compliant?") is not a claim.
    for (const s of sentences) if (re.test(s) && !(claimsOnly && s.trim().endsWith("?"))) errors.push(`${name}: ${why}: "${s.trim().slice(0, 140)}"`);
  }
  for (const s of sentences) {
    if (ANON.re.test(s) && !/\bnot\b[^.]*\banonymous\b|\banonymous\b[^.]*\bnot\b/i.test(s)) {
      errors.push(`${name}: ${ANON.why}: "${s.trim().slice(0, 140)}"`);
    }
  }
  for (const re of WARN) if (re.test(text)) warnings.push(`${name}: placeholder ${re}`);
}

for (const w of warnings) console.log('WARN  ' + w);
for (const e of errors) console.log('FAIL  ' + e);
console.log(`${html.length} pages checked, ${errors.length} failures, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
