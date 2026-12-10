import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// public/assets holds the design-system kit as plain files, so the bundle goes to build/
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { assetsDir: 'build' },
})
