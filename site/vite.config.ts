import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Docs site, deployed to GitHub Pages. Hash routing + a relative base make it
// work under any sub-path (e.g. https://user.github.io/FluxerUI/).
export default defineConfig({
  root: import.meta.dirname,
  base: './',
  plugins: [react()],
  resolve: {
    alias: { '@xcrafttm/fluxer-ui': resolve(import.meta.dirname, '../src/index.ts') },
  },
  build: { outDir: resolve(import.meta.dirname, 'dist'), emptyOutDir: true },
  server: {
    host: '127.0.0.1',
    port: 5174,
    allowedHosts: process.env.FX_ALLOWED_HOSTS ? process.env.FX_ALLOWED_HOSTS.split(',') : [],
  },
});
