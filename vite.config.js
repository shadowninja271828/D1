import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: '/' keeps asset URLs root-relative so the app deploys cleanly to Vercel / Netlify.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
