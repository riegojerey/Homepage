import { defineConfig } from 'vitest/config'

export default defineConfig({
  oxc: { jsx: { runtime: 'automatic' } }, // tsconfig says "preserve" for Next; vitest needs real JSX output
  test: { include: ['tests/**/*.test.ts'] },
})
