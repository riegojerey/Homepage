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

  it.each(['R&D Director, Exoid Robotics', 'Founder, Digitap Systems', 'riegojere@gmail.com'])('contains %s', (s) =>
    expect(html).toContain(esc(s)),
  )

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

  it.each(['Your Portfolio', 'Kanagawa Theme', 'resume.pdf'])('does not contain %s', (s) => expect(html).not.toContain(s))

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
