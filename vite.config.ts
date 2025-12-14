import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

const BACKEND_URL = 'http://v2991160.hosted-by-vdsina.ru'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/proxy': {
        target: BACKEND_URL,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/proxy/, '')
      }
    }
  },
  resolve: {
    alias: {
      shared: path.resolve(__dirname, './src/shared'),
      pages: path.resolve(__dirname, './src/pages'),
      entities: path.resolve(__dirname, './src/entities'),
      features: path.resolve(__dirname, './src/features')
    }
  }
})
