import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // @ts-expect-error vitest extends vite config
  test: {
    environment: 'jsdom',
  },
})
