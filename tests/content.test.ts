import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { createParser } from '@openuidev/react-lang'
import { portfolioLibrary } from '../src/openui/library'

const dir = join(__dirname, '../src/content/projects')
const files = readdirSync(dir).filter((f) => f.endsWith('.oui')).sort()
const parser = createParser(portfolioLibrary.toJSONSchema(), 'Project')

const ALLOWED_URLS = [
  'https://riegojerey.github.io/quotemaker/',
  'https://github.com/riegojerey/quotemaker',
  'https://github.com/riegojerey/exoidduinoblocks',
  'https://github.com/riegojerey/ExoidPlateManager',
  'https://github.com/riegojerey/PID-Beam-Ball-balance',
]

describe('project content', () => {
  it('finds six projects', () => expect(files).toHaveLength(6))

  it('NN prefixes are unique and contiguous from 01', () => {
    const nums = files.map((f) => f.slice(0, 2))
    expect(nums).toEqual(files.map((_, i) => String(i + 1).padStart(2, '0')))
  })

  describe.each(files)('%s', (file) => {
    const src = readFileSync(join(dir, file), 'utf8')
    const result = parser.parse(src)

    it('parses with no errors or unresolved references', () => {
      expect(result.meta.errors).toEqual([])
      expect(result.meta.unresolved).toEqual([])
      expect(result.meta.orphaned).toEqual([])
      expect(result.meta.incomplete).toBe(false)
      expect(result.root).not.toBeNull()
    })

    it('has title, meta, summary and stack', () => {
      const p: any = result.root
      expect(p.typeName).toBe('Project')
      expect(p.props.title).toBeTruthy()
      expect(p.props.meta?.typeName).toBe('Meta')
      expect(p.props.summary?.typeName).toBe('Summary')
      expect(p.props.stack?.props.items.length).toBeGreaterThan(0)
    })

    it('only links to allowed URLs', () => {
      for (const url of src.match(/https?:\/\/[^\s"')]+/g) ?? []) expect(ALLOWED_URLS).toContain(url)
    })
  })

  it('tapin uses the tapin diagram', () => {
    expect(readFileSync(join(dir, files[0]), 'utf8')).toContain('Diagram("tapin")')
  })
})
