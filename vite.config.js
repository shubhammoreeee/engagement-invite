import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/invite-engagement/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
  server: {
    base: '/invite-engagement/',
  },
})
