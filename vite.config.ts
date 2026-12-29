import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Always ship fonts as files: the CSP allows no data: fonts.
    assetsInlineLimit: 0,
  },
})
