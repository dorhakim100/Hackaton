import { writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { buildThemeScss, colorTokens } from '../src/theme/tokens.ts'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outPath = resolve(
  __dirname,
  '../src/assets/styles/setup/_tokens.generated.scss',
)

writeFileSync(outPath, buildThemeScss(colorTokens), 'utf8')
console.log(`Wrote ${outPath}`)
