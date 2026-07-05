import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In production (Vercel), VITE_API_URL points to your Render backend.
// In development, the proxy forwards /api → localhost:5000.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
