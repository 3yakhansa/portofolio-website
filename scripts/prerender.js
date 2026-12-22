import { readFileSync, writeFileSync, rmSync } from 'node:fs'
const { render } = await import('../dist-ssr/entry-server.js')
const file = new URL('../dist/index.html', import.meta.url)
writeFileSync(file, readFileSync(file, 'utf8').replace('<!--app-->', () => render()))
rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true })
