/**
 * Resolve a public asset path relative to the Vite base URL.
 * Works in both development and production builds.
 *
 * Usage at the site root: asset('/assets/hero-couple.jpg') → '/assets/hero-couple.jpg'
 */
const BASE = import.meta.env.BASE_URL;

export function asset(path) {
  // Strip leading slash so we don't double-up with BASE trailing slash
  return BASE + path.replace(/^\//, "");
}
