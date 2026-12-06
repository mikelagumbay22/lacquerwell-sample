import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import site from './src/site.json' with { type: 'json' };

const inputs = { main: resolve(__dirname, 'index.html') };
for (const p of site.pages.filter((p) => p.slug)) inputs[p.slug] = resolve(__dirname, `${p.slug}/index.html`);
for (const l of site.listings || []) inputs[`l-${l.slug}`] = resolve(__dirname, `residences/${l.slug}/index.html`);

export default defineConfig({
  base: process.env.BASE || './',
  plugins: [react()],
  build: { rollupOptions: { input: inputs }, chunkSizeWarningLimit: 900 },
});
