/**
 * Resolve a public asset path relative to the Vite base URL.
 * Works in both dev (base: '/invite-engagement/') and production builds.
 *
 * Usage: asset('/assets/hero-couple.jpg')  → '/invite-engagement/assets/hero-couple.jpg'
 */
const BASE = import.meta.env.BASE_URL; // e.g. '/invite-engagement/' or '/'

export function asset(path) {
  // Strip leading slash so we don't double-up with BASE trailing slash
  return BASE + path.replace(/^\//, "");
}
