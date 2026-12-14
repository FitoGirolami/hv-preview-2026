import { defineConfig } from 'vite';

export default defineConfig({
  base: '/hv-preview-2026/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2022'
  }
});
