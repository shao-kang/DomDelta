import { defineConfig } from 'vite'

export default defineConfig({
  resolve: {
    alias: {
      '@': 'src',
    },
  },
  build: {
    lib: {
      entry: './lib/main.ts',
      name: 'Counter',
      fileName: 'counter',
    },
  },
  test: {
    include: [
      './test/**/*.test.*',
      './**/*.{test,spec}.ts',
    ],
  },
})
