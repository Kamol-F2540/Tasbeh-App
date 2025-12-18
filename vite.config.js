import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Tasbeh Counter',
        short_name: 'Tasbeh',
        start_url: '/',
        display: 'standalone',
        theme_color: '#2e7d32'
      }
    })
  ]
})
