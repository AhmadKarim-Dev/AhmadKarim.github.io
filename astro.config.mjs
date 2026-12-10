// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';

/**
 * Where the site is served. This is the ONLY place the address lives.
 *
 * Now (repo "AhmadKarim.github.io" under the "ahmadkarim-dev" account):
 *   https://ahmadkarim-dev.github.io/AhmadKarim.github.io/
 *
 * If you rename the repo to "ahmadkarim-dev.github.io", the site moves to the root
 * (https://ahmadkarim-dev.github.io/): then set BASE to '/'.
 * With a custom domain: set SITE to it and BASE to '/'.
 */
const SITE = 'https://ahmadkarim-dev.github.io';
const BASE = '/AhmadKarim.github.io';

/** Prefixes root-relative links and images written inside Markdown ("/systems/x/", "/media/a.png") with BASE. */
const prefix = BASE.replace(/\/+$/, '');
/** @param {string} u */
const withBase = (u) => (prefix && u.startsWith('/') && !u.startsWith('//') && !u.startsWith(prefix + '/') ? prefix + u : u);
const baseLinks = {
  name: 'base-links',
  /** @param {any} node @param {any} ctx */
  link(node, ctx) { const u = withBase(node.url); if (u !== node.url) ctx.setField(node, 'url', u); },
  /** @param {any} node @param {any} ctx */
  image(node, ctx) { const u = withBase(node.url); if (u !== node.url) ctx.setField(node, 'url', u); },
};

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  // Mermaid is a large chunk, loaded only on pages with a diagram.
  vite: { build: { chunkSizeWarningLimit: 3000 } },
  integrations: [mdx(), sitemap()],
  markdown: {
    // Code colors come from CSS variables in src/styles/global.css, so they follow the site theme.
    shikiConfig: { theme: 'css-variables' },
    // Mermaid blocks are left as text and drawn in the browser (features.mermaid in site.config.ts).
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid', 'math'] },
    processor: satteri({ mdastPlugins: [baseLinks] }),
  },
});
