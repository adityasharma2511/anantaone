import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    // Proxies /api/enquiry to Netlify Dev (port 8888) when you run `npm run dev:netlify` in another
    // terminal. UI-only work needs only `npm run dev` — enquiry form requires Netlify Dev + `.env`.
    proxy: {
      '/api/enquiry': {
        target: 'http://127.0.0.1:8888',
        changeOrigin: true,
      },
    },
  },
});
