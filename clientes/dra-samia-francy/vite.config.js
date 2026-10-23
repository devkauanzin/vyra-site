import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base relativa para funcionar em qualquer subpasta (GitHub Pages, hospedagem comum etc.)
export default defineConfig({
  base: './',
  plugins: [react()],
});
