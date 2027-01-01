// Renders public/og.png (1200x630), the link-preview image, with the site's own Inter and colours.
// Needs out/ (run `npm run build` first). Not part of `npm test`. Usage: node scripts/make-og.mjs
import { createServer } from 'node:http'
import { existsSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const here = join(fileURLToPath(import.meta.url), '..')
const root = join(here, '../out')
if (!existsSync(join(root, 'index.html'))) throw new Error('out/ is missing: run `npm run build` first')

// The @font-face rules next/font wrote into the built CSS (they point at /Homepage/_next/static/media/).
const cssDir = join(root, '_next/static/css')
const fontFaces = readdirSync(cssDir)
  .filter((f) => f.endsWith('.css'))
  .flatMap((f) => readFileSync(join(cssDir, f), 'utf8').match(/@font-face\{[^}]*\}/g) ?? [])
  .join('\n')
const family = fontFaces.match(/font-family:([^;]+);/)?.[1] ?? 'sans-serif'

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${fontFaces}
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #FFFFFF; color: #0B1F3A; font-family: ${family}, sans-serif; }
.card { position: relative; height: 100%; padding: 88px 96px; }
.role { font-size: 28px; font-weight: 600; color: #1D4ED8; }
h1 { margin-top: 10px; font-size: 76px; font-weight: 700; letter-spacing: -0.02em; line-height: 1.05; }
p { margin-top: 34px; max-width: 24ch; font-size: 40px; font-weight: 600; line-height: 1.2; letter-spacing: -0.015em; color: #334155; }
svg { position: absolute; left: 96px; right: 96px; bottom: 72px; width: 1008px; height: 24px; }
.url { position: absolute; right: 96px; bottom: 100px; font: 400 22px ui-monospace, Menlo, Consolas, monospace; color: #5B6472; }
</style></head><body><div class="card">
<div class="role">Electronics engineer</div>
<h1>Riego Jeremy Terte</h1>
<p>I design the circuit, write the firmware, and build the software around it.</p>
<div class="url">riegojerey.github.io/Homepage</div>
<svg viewBox="0 0 1008 24"><path d="M6 12 H620 L640 4 H1002" stroke="#1D4ED8" stroke-width="3" fill="none"/>
<circle cx="6" cy="12" r="6" fill="#1D4ED8"/><circle cx="1002" cy="4" r="4" fill="#1D4ED8"/></svg>
</div></body></html>`

const page0 = join(root, '__og.html')
writeFileSync(page0, html)
const types = { '.html': 'text/html', '.woff2': 'font/woff2', '.css': 'text/css' }
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  if (!path.startsWith('/Homepage/')) return res.writeHead(404).end()
  const file = normalize(join(root, path.slice('/Homepage/'.length)))
  if (!file.startsWith(root) || !existsSync(file) || statSync(file).isDirectory()) return res.writeHead(404).end()
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file))
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const cacheDir = join(homedir(), '.cache/ms-playwright')
const chromeDir = readdirSync(cacheDir).filter((d) => d.startsWith('chromium-')).sort().pop()
const browser = await chromium.launch({ executablePath: join(cacheDir, chromeDir, 'chrome-linux64/chrome'), args: ['--no-sandbox'] })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await page.goto(`http://127.0.0.1:${server.address().port}/Homepage/__og.html`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: join(here, '../public/og.png') })
  console.log('wrote public/og.png')
} finally {
  await browser.close()
  server.close()
  rmSync(page0)
}
