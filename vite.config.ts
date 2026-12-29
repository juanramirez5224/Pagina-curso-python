import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  worker: {
    format: 'es',
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          codemirror: [
            '@uiw/react-codemirror',
            '@codemirror/lang-python',
            '@codemirror/theme-one-dark',
            '@codemirror/view',
            '@codemirror/state',
          ],
          jszip: ['jszip'],
        },
      },
    },
  },
});
