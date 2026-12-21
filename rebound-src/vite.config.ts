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
  // Превью живёт на 5181: этот порт проксируется платформой, и по нему
  // открывается живой просмотр. strictPort обязателен — без него каждый новый
  // `vite preview` при занятом порте тихо уезжал на 5182, 5183, … и в браузере
  // оставалась висеть старая сборка на старом порту.
  preview: {
    host: '0.0.0.0',
    port: 5181,
    strictPort: true,
    allowedHosts: true,
  },
});
