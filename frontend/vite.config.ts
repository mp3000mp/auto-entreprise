import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@tests': fileURLToPath(new URL('./tests', import.meta.url)),
      '~bootstrap': fileURLToPath(new URL('./node_modules/bootstrap', import.meta.url)),
      // vue-filepond's "browser" field points to a UMD build, which Vite 8 (Rolldown)
      // wraps with Node-mode interop: `default` becomes the whole exports object.
      // Force the ESM build instead.
      'vue-filepond': fileURLToPath(new URL('./node_modules/vue-filepond/dist/vue-filepond.esm.js', import.meta.url)),
    }
  }
})
