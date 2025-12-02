import { defineConfig } from 'astro/config';
import VitePWA from '@vite-pwa/astro';

// https://astro.build/config
export default defineConfig({
  integrations: [
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,woff,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/detra-scary-sibilantly\.ngrok-free\.dev\/webhook\/ErpAPP/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60, // Cache por 60 segundos
              },
            },
          },
        ],
      },
      manifest: {
        name: 'Panel de Trabajadores',
        short_name: 'Trabajadores',
        description: 'Panel de trabajadores activos en tiempo real',
        theme_color: '#1e40af',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
  output: 'static',
});

