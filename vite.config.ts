import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Project Pages URL: https://tbezljudova-bit.github.io/art-in-context/
  base: '/art-in-context/',
  plugins: [react(), tailwindcss()],
})
