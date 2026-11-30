// @ts-check
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

import { SITE_URL } from './lib/site';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  // `/bookshelf` → `bookshelf.html`; the edge handler maps clean URLs to files
  // and redirects trailing slashes away, as the site did on Vercel.
  trailingSlash: 'never',
  build: { format: 'file' },
  // Code fences are highlighted at build time by Shiki (no client JS).
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      // Emit CSS variables only; styles/tailwind.css picks light or dark.
      defaultColor: false,
      wrap: false,
    },
  },
  integrations: [react(), mdx()],
  // Import aliases (`@lib/*`, …) come from `paths` in tsconfig.json.
  vite: { plugins: [tailwindcss()] },
});
