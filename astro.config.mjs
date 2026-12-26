// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Temporary GitHub Pages project URL; swap to custom domain and remove `base` when ready
  site: 'https://kresnananta.github.io',
  base: '/myWebsite-2.0',
  trailingSlash: 'always',
  prefetch: true,
  integrations: [svelte()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
