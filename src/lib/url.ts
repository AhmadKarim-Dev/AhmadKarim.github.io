/**
 * Turns a site path ("/systems/", "/cv/file.pdf") into a link that works wherever the site is hosted.
 * The site's sub-folder comes from `base` in astro.config.mjs, so paths in content and config
 * are always written from the site root and never need to change if the address changes.
 * Full URLs, mailto:, tel: and #anchors pass through untouched.
 */
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function url(path?: string): string {
  if (!path) return '';
  if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path;
  return base + (path.startsWith('/') ? path : `/${path}`);
}
