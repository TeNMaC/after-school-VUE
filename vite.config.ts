
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/after-school-VUE/" : "/",
  plugins: [
    vue(),
    vueDevTools()
  ],

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },

  server: {
    proxy: {
      '/lessons': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true
      },

      '/teachers': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true
      },

      '/orders': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true
      }
    }
  }
}))
