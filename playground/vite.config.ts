import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: resolve(import.meta.dirname),
  base: './',
  plugins: [react()],
  resolve: {
    alias: { '@xcrafttm/fluxer-ui': resolve(import.meta.dirname, '../src/index.ts') },
  },
  build: { outDir: resolve(import.meta.dirname, 'dist'), emptyOutDir: true },
  server: {
    host: '127.0.0.1',
    port: 5173,
    // Extra host names allowed to reach the dev server, e.g. a code-server proxy domain.
    // Set FX_ALLOWED_HOSTS="example.com,other.dev" when you need it.
    allowedHosts: process.env.FX_ALLOWED_HOSTS ? process.env.FX_ALLOWED_HOSTS.split(',') : [],
  },
});
