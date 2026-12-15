import { readdirSync, statSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const directory = 'dist/assets'
const html = readFileSync('dist/index.html', 'utf8')
const fonts = readdirSync(directory).filter((file) => file.endsWith('.woff2'))
const bytes = fonts.reduce((sum, file) => sum + statSync(join(directory, file)).size, 0)
console.log(`Initial WOFF2 files: ${fonts.length}, ${bytes} bytes`)
if (fonts.length !== 3 || bytes > 185_000)
  throw new Error('Expected three font files within a combined budget of 185 kB')
for (const file of fonts) {
  const preload = html.match(/<link\b[^>]*>/g)?.find((tag) => tag.includes('/assets/' + file))
  if (
    !preload?.includes('rel="preload"') ||
    !preload.includes('as="font"') ||
    !preload.includes('crossorigin')
  )
    throw new Error(`Missing font preload for ${file}`)
}
