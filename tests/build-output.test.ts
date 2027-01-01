import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const out = join(__dirname, '../out')
const have = existsSync(join(out, 'index.html'))
if (!have) console.warn('build-output.test: out/ is missing, run `npm run build` first. Tests skipped.')

const html = have ? readFileSync(join(out, 'index.html'), 'utf8') : ''
const projectDir = join(__dirname, '../src/content/projects')
const titles = readdirSync(projectDir).map((f) => readFileSync(join(projectDir, f), 'utf8').match(/Project\("([^"]+)"/)![1])
// React escapes & and ' in text
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/'/g, '&#x27;')

describe.skipIf(!have)('out/index.html', () => {
  it.each(titles)('contains project title %s', (t) => expect(html).toContain(esc(t)))

  it('contains riegojere@gmail.com', () => expect(html).toContain('riegojere@gmail.com'))

  // The fact row (first screen) names both current roles, role first, organisation under it.
  it.each([
    ['R&D Director', 'Exoid Robotics'],
    ['Founder', 'Digitap Systems'],
  ])('fact row has %s, %s', (role, org) => {
    const facts = html.match(/<dl class="facts">(.*?)<\/dl>/)?.[1] ?? ''
    expect(facts).toContain(`<strong>${esc(role)}</strong><span>${org}</span>`)
  })

  it('has summary and stack text in static HTML', () => {
    expect(html).toContain('licence plates that Home Assistant')
  })

  it.each(['tapin', 'NTAG', 'classroom attendance', 'Working demo'])('has no private trace %s', (s) =>
    expect(html.toLowerCase()).not.toContain(s.toLowerCase()),
  )

  it('has no tapin file names in out/', () => {
    const names = (readdirSync(out, { recursive: true }) as string[]).filter((f) => /tapin/i.test(f))
    expect(names).toEqual([])
  })

  it.each(['Your Portfolio', 'Kanagawa Theme', 'resume.pdf', 'PDF generation'])('does not contain %s', (s) => expect(html).not.toContain(s))

  // Hiring audience (PRODUCT.md, 2026-12-30)
  it.each([
    'I design the circuit, write the firmware, and build the software around it.',
    'Open to conversations with engineering teams',
    'mailto:riegojere@gmail.com?subject=CV%20request',
    'https://www.linkedin.com/in/riego-terte-210164173/',
  ])('first screen has %s', (s) => expect(html).toContain(esc(s)))

  it.each(['facebook.com', 'twitter.com', 'x.com/'])('does not link %s', (s) => expect(html).not.toContain(s))

  // Review fixes, 2027-01-01
  it('shows the email address as text in the sidebar, not only behind a mailto', () => {
    const side = html.match(/<header class="side">(.*?)<\/header>/)?.[1] ?? ''
    expect(side).toContain('<p class="addr">riegojere@gmail.com</p>')
  })

  it('has a link preview: og and twitter image point at og.png, which exists', () => {
    for (const p of ['property="og:image"', 'name="twitter:image"']) {
      expect(html).toMatch(new RegExp(`<meta ${p} content="https://riegojerey\\.github\\.io/Homepage/og\\.png"`))
    }
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image"')
    expect(existsSync(join(out, 'og.png'))).toBe(true)
  })

  it('every project with screenshots leads with one at full card width', () => {
    expect(html.match(/<div class="lead">/g)?.length).toBe(3)
  })

  it('lists hardware proof before the in-development app', () => {
    const at = (t: string) => html.indexOf(esc(t))
    expect(at('Quote Maker')).toBeLessThan(at('ExoiDuino Blocks'))
    expect(at('PID ball-and-beam')).toBeLessThan(at('PlateQuote'))
  })

  it('has exactly one h1, the name', () => {
    const h1s = [...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)].map((m) => m[1])
    expect(h1s).toEqual(['Riego Jeremy Terte'])
  })

  // Owner removals, 2026-12-30 (PRODUCT.md "Owner removals"): no status dots, no green, no repeated lines.
  it.each(['class="dot"', 'Based in the Philippines', 'Riego Jeremy Terte, electronics engineer', '>Live<'])(
    'does not contain removed %s',
    (s) => expect(html).not.toContain(s),
  )

  it('uses no green: no success tag variant and no green colour tokens', () => {
    expect(html).not.toMatch(/openui-tag[^"]*success/)
    for (const g of ['#16a34a', '#166534', '#DCFCE7', '#86EFAC', '#123224']) expect(html.toLowerCase()).not.toContain(g.toLowerCase())
  })

  it('has no percentage skill values', () => expect(html).not.toMatch(/>\s*\d{1,3}\s*%\s*</))

  it('root-relative src/href start with /Homepage/', () => {
    for (const m of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
      if (m[1].startsWith('//')) continue
      expect(m[1].startsWith('/Homepage/'), m[1]).toBe(true)
    }
  })

  it('every referenced /Homepage/ asset exists in out/', () => {
    const refs = new Set([...html.matchAll(/(?:src|href)="\/Homepage\/([^"#?]+)"/g)].map((m) => m[1]))
    expect(refs.size).toBeGreaterThan(0)
    for (const r of refs) expect(existsSync(join(out, r)), r).toBe(true)
  })
})
