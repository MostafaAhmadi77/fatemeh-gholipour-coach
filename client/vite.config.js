// Vite config: React, PWA ("نصب اپ"), "@/..." import alias and the /api dev proxy.
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { palette } from './src/theme/palette.js';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png', 'brand/*.svg'],
      manifest: {
        id: '/',
        name: 'فاطمه قلی‌پور · مربی فیتنس بانوان',
        short_name: 'Gholipour',
        description: 'برنامه اختصاصی، حرکات سه‌بعدی، نوبت آنالیز بدن و چت با مربی',
        start_url: '/login?pwa=1',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: palette.ink,
        theme_color: palette.ink,
        lang: 'fa',
        dir: 'rtl',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          {
            src: '/icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // New deploys take over at once and old caches are dropped, so visitors never see a stale build.
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/api/],
        globPatterns: ['**/*.{js,css,html,woff2,png,webp,svg}'],
        globIgnores: ['images/**'], // site photos load on demand, not at app install
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/images/'),
            handler: 'CacheFirst',
            options: { cacheName: 'site-photos-v2', expiration: { maxEntries: 60 } },
          },
        ],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
      },
    }),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:4000' },
  },
  build: {
    chunkSizeWarningLimit: 1000, // three.js is big but only loads on 3D pages
    rollupOptions: {
      output: {
        // React libraries in one long-cached file. three.js, recharts and MediaPipe are split
        // automatically into lazy chunks that only load on the pages that use them.
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom', '@tanstack/react-query'],
        },
      },
    },
  },
});
