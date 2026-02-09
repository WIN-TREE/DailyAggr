import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'https://dailyapi.2dt0.de/v1',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      },
      '/uapi': {
        target: 'https://uapis.cn/api/v1',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/uapi/, '')
      },
      '/denoapi': {
        target: 'https://baike.deno.dev/',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/denoapi/, '')
      }
    }
  },
})