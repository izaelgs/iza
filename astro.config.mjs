// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Produção: iza.dev.br (custom domain) ou iza.netlify.app — Netlify define URL no build.
// https://docs.astro.build/en/guides/deploy/netlify/
const siteUrl = process.env.URL || 'https://iza.dev.br';

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  vite: {
    plugins: [tailwindcss()],
  },
});