// Serves out/ under /Homepage/ on a free localhost port, loads it in Chromium, and fails on any
// request to another host or any console error / page error. Not part of `npm test`.
// Usage: node scripts/check-requests.mjs [--shots dir]   (optional screenshots at 1440x900 and 390x844, light and dark)
import { createServer } from 'node:http'
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const root = join(fileURLToPath(import.meta.url), '../../out')
if (!existsSync(join(root, 'index.html'))) throw new Error('out/ is missing: run `npm run build` first')
const shotsDir = process.argv[2] === '--shots' ? process.argv[3] : null

const cacheDir = join(homedir(), '.cache/ms-playwright')
const chromeDir = readdirSync(cacheDir).filter((d) => d.startsWith('chromium-')).sort().pop()
const executablePath = join(cacheDir, chromeDir, 'chrome-linux64/chrome')

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain', '.json': 'application/json' }
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  if (!path.startsWith('/Homepage/')) return res.writeHead(404).end('not under /Homepage/')
  let file = normalize(join(root, path.slice('/Homepage/'.length)))
  if (!file.startsWith(root)) return res.writeHead(403).end()
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
  if (!existsSync(file)) return res.writeHead(404).end('missing ' + path)
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file))
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const origin = `http://127.0.0.1:${server.address().port}`

const problems = []
let requests = 0
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] })
try {
  for (const [name, viewport, scheme] of [['desktop-light', { width: 1440, height: 900 }, 'light'], ['desktop-dark', { width: 1440, height: 900 }, 'dark'], ['mobile-light', { width: 390, height: 844 }, 'light']]) {
    const ctx = await browser.newContext({ viewport, colorScheme: scheme })
    await ctx.addInitScript(() => {
      window.__cls = 0
      new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value })).observe({ type: 'layout-shift', buffered: true })
    })
    const page = await ctx.newPage()
    page.on('request', (r) => {
      requests++
      if (new URL(r.url()).origin !== origin && !r.url().startsWith('data:')) problems.push(`${name}: external request ${r.url()}`)
    })
    page.on('response', (r) => { if (r.status() >= 400) problems.push(`${name}: HTTP ${r.status()} ${r.url()}`) })
    page.on('console', (m) => { if (m.type() === 'error') problems.push(`${name}: console error ${m.text()}`) })
    page.on('pageerror', (e) => problems.push(`${name}: pageerror ${e.message}`))
    await page.goto(origin + '/Homepage/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(2500)
    const cls = await page.evaluate(() => window.__cls)
    console.log(`${name}: CLS ${cls.toFixed(3)}`)
    if (cls > 0.01) problems.push(`${name}: layout shift ${cls.toFixed(3)} > 0.01`)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (overflow > 0) problems.push(`${name}: horizontal overflow of ${overflow}px`)
    if (shotsDir) {
      mkdirSync(shotsDir, { recursive: true })
      await page.screenshot({ path: join(shotsDir, `${name}-first.png`) })
      await page.screenshot({ path: join(shotsDir, `${name}-full.png`), fullPage: true })
    }
    await ctx.close()
  }
  // JavaScript off: the static HTML alone must already lay the first Stack's tags out on one row.
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false })
  const page = await ctx.newPage()
  await page.goto(origin + '/Homepage/')
  const tops = []
  const block = page.locator('.openui-tag-block', { has: page.locator('.openui-tag:nth-child(3)') }).first()
  for (let i = 0; i < 3; i++) tops.push((await block.locator('.openui-tag').nth(i).boundingBox())?.y)
  console.log(`no-JS: first three Stack tag tops ${tops.join(', ')}`)
  if (tops.some((t) => t === undefined || Math.abs(t - tops[0]) > 1)) problems.push(`no-JS: Stack tags not on one row (tops ${tops.join(', ')})`)
  await ctx.close()
} finally {
  await browser.close()
  server.close()
}
if (problems.length) {
  console.error('FAIL\n' + [...new Set(problems)].join('\n'))
  process.exit(1)
}
console.log(`OK: ${requests} requests in 3 page loads, all to ${origin}; no console or page errors; no horizontal overflow.`)
