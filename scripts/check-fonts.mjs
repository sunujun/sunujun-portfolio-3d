import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const directory = 'dist/assets'
const fonts = readdirSync(directory).filter(
  (file) => file.startsWith('Pretendard-') && file.endsWith('.woff2'),
)
const bytes = fonts.reduce((sum, file) => sum + statSync(join(directory, file)).size, 0)
const original = ['Regular', 'Bold'].reduce((sum, style) => {
  const path = 'node_modules/pretendard/dist/web/static/woff2/Pretendard-' + style + '.woff2'
  return sum + statSync(path).size
}, 0)
console.log(
  `Pretendard WOFF2 files: ${fonts.length}, ${bytes} bytes vs ${original} bytes for the two full weights.`,
)
if (fonts.length !== 2 || bytes > 550_000) {
  throw new Error('Expected two production font files within a combined budget of 550 kB')
}
