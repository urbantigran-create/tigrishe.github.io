import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: '../rebound',
    emptyOutDir: true,
    target: 'es2020',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 2000,
  },
  server: {
    host: '0.0.0.0',
    port: 5180,
    strictPort: false,
    allowedHosts: true,
  },
});
