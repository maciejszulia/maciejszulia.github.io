// Compares the README claims that describe code with the code and the build.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const readme = readFileSync('README.md', 'utf8')

test('README: the language versions it names are the prerendered pages', () => {
  assert.match(readme, /English \(`\/`\) and Polish \(`\/pl\/`\)/)
  assert.ok(existsSync('dist/index.html') && existsSync('dist/pl/index.html'))
  assert.match(readFileSync('src/content.ts', 'utf8'), /export const CONTENT: Record<Lang, Content> = \{ en, pl \}/)
})

test('README: the WebGL width threshold matches the code', () => {
  assert.match(readme, /at least 900px wide/)
  assert.match(readFileSync('src/fx.tsx', 'utf8'), /\(min-width: 900px\) and \(hover: hover\)/)
})
