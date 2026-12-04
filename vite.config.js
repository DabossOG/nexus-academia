import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// host: true lets the dev server be reached from other devices and from
// browser-based environments such as GitHub Codespaces.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
})
