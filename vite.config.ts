import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  // ── Local dev ────────────────────────────────────────────────────
  server: {
    port: 5173,
    proxy: {
      // In dev, proxy /api/* to the Railway backend to avoid CORS.
      // In production, Vercel rewrites handle this (see vercel.json).
      '/api': {
        target: 'https://potsman-test-case-generator-production.up.railway.app',
        changeOrigin: true,
      },
    },
  },

  // ── Production build ─────────────────────────────────────────────
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        // Split vendor chunks for better long-term caching
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'react';
          }
        },
      },
    },
  },
})
