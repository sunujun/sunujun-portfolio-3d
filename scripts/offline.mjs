import { build } from 'vite'
import { readFile, writeFile, readdir } from 'node:fs/promises'
const read = (path) => readFile(path, 'utf8')
const url = async (path, mime) => 'data:' + mime + ';base64,' + (await readFile(path)).toString('base64')
const bundle = await build({
  logLevel: 'error',
  build: {
    write: false,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: { input: 'src/main.tsx', output: { inlineDynamicImports: true } },
  },
})
const scripts = bundle.output.filter((o) => o.type === 'chunk')
if (scripts.length !== 1) throw Error('The offline page must contain a single script.')
let js = scripts[0].code.replaceAll('</script', '<\\/script')
let html = (await read('dist/index.html'))
  .replace(/<link\s+rel="preload"[^>]+>/g, '')
  .replace(/<link rel="canonical"[^>]*>/, '')
let css = await read('dist' + html.match(/<link rel="stylesheet".*?href="([^"]+)"/)[1])
for (const [path, type] of [
  ['/seongjun-oh-resume.pdf', 'application/pdf'],
  ['/mark.svg', 'image/svg+xml'],
  ['/proofrun.png', 'image/png'],
  ['/framepick.png', 'image/png'],
  ['/framepick-benchmark.csv', 'text/csv'],
  ['/fold-board.jpg', 'image/jpeg'],
]) {
  const data = await url('dist' + path, type)
  html = html.replaceAll(path, data)
  js = js.replaceAll(path, data)
}
for (const path of new Set([...css.matchAll(/url\(["']?(\/[^"')]+)["']?\)/g)].map((m) => m[1]))) {
  const data = await url('dist' + path, path.endsWith('.webp') ? 'image/webp' : 'font/woff2')
  css = css.replaceAll(path, data)
}
html = html
  .replace(/<link rel="stylesheet"[^>]+>/, () => '<style>' + css + '</style>')
  .replace(/<script type="module"[^>]*><\/script>/, () => '<script type="module">' + js + '</script>')
const notes = await Promise.all(
  (await readdir('public/licenses')).map(async (f) => f + '\n' + (await read('public/licenses/' + f))),
)
html += '\n<!--\n' + notes.join('\n\n').replaceAll('--', '—') + '\n-->\n'
if (
  /<(script|link|img)[^>]* (src|href)="(?!data:)/.test(html) ||
  /url\(["']?\//.test(css) ||
  !html.includes('data:application/pdf;base64,') ||
  !html.includes('data:text/csv;base64,')
)
  throw Error('Unexpected external asset')
await writeFile('Seongjun-Oh.html', html)
console.log('Self-contained résumé written to Seongjun-Oh.html')
