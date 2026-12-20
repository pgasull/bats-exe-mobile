import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/bats-exe-mobile/',
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon.svg'],
      manifest: {
        name: 'BATS.EXE',
        short_name: 'BATS.EXE',
        description: 'A mobile-first vertical arcade space shooter.',
        theme_color: '#090b16',
        background_color: '#090b16',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/bats-exe-mobile/',
        scope: '/bats-exe-mobile/',
        icons: [
          {
            src: 'icons/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ]
});