import { defineConfig } from 'vite'

export default defineConfig({
  root: 'examples',
  build: {
    outDir: '../dist',
  },
  server: {
    port: 3000,
    open: true
  },
  optimizeDeps: {
    include: ['../src/**/*']
  }
})
