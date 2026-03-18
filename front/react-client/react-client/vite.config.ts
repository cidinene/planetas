import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Proxy API calls to backend to avoid CORS in development
      '/api': {
        target: 'http://localhost:3500',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '/api'),
      },
      '/login': {
        target: 'http://localhost:3500',
        changeOrigin: true,
        secure: false,
      },
      
    },
  },
})
