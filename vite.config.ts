import { writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

import { buildThemeScss, colorTokens } from './src/theme/tokens'

const rootDir = dirname(fileURLToPath(import.meta.url))

function themeTokensPlugin(): Plugin {
  const tokensFile = resolve(rootDir, 'src/theme/tokens.ts')
  const outFile = resolve(
    rootDir,
    'src/assets/styles/setup/_tokens.generated.scss',
  )

  function writeThemeScss() {
    writeFileSync(outFile, buildThemeScss(colorTokens), 'utf8')
  }

  return {
    name: 'hackaton-theme-tokens',
    buildStart() {
      writeThemeScss()
    },
    configureServer(server) {
      server.watcher.add(tokensFile)
      server.watcher.on('change', (path) => {
        if (path === tokensFile) {
          writeThemeScss()
          server.ws.send({ type: 'full-reload' })
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [themeTokensPlugin(), react()],
  // @ts-expect-error vitest extends vite config
  test: {
    environment: 'jsdom',
  },
})
