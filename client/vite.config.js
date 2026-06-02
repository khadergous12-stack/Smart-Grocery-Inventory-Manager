import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config — proxies /api calls to the Express backend in dev
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
});
