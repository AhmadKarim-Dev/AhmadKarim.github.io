// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // GitHub Pages user site. Change only if you move to a custom domain.
  site: 'https://ahmadkarim.github.io',
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
  markdown: {
    // Code colors come from CSS variables in src/styles/global.css, so they follow the site theme.
    shikiConfig: { theme: 'css-variables' },
    // Mermaid blocks are left as text and drawn in the browser (features.mermaid in site.config.ts).
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid', 'math'] },
  },
});
