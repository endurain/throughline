// Prefix a site path with the deploy base (import.meta.env.BASE_URL), so the
// site works at a domain root (getcomperio.com) and under a subpath
// (endurain.github.io/throughline). External links, mailto: and #anchors
// pass through unchanged.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string): string => (path.startsWith('/') ? base + path : path);

// The current path without the base, for "is this nav item active?".
export const stripBase = (path: string): string =>
  (base && path.startsWith(base) ? path.slice(base.length) : path) || '/';
