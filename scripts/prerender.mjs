import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { readFile, writeFile } from 'node:fs/promises'

// Vite resolves TSX and all installed dependencies for the build-time render.
const server = await createServer({
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  esbuild: { jsx: 'automatic' },
  optimizeDeps: { noDiscovery: true },
})
try {
  const { App } = await server.ssrLoadModule('/src/App.tsx')
  const content = renderToString(createElement(App))
  const template = await readFile('dist/index.html', 'utf8')
  if (!template.includes('<div id="root"></div>') || !content.includes('컴퓨터공학부'))
    throw Error('The résumé could not be prerendered')
  await writeFile(
    'dist/index.html',
    template.replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>'),
  )
} finally {
  await server.close()
}
