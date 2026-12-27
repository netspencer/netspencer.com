import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        world: resolve(__dirname, 'world/index.html'),
        whatCompounded: resolve(__dirname, 'writing/what-compounded/index.html'),
      },
    },
  },
})
