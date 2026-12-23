// Compares the README claims that describe code with the code and the build.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const readme = readFileSync('README.md', 'utf8')

test('README: the language versions it names are the prerendered pages', () => {
  assert.match(readme, /English \(`\/`\) and Polish \(`\/pl\/`\)/)
  assert.ok(existsSync('dist/index.html') && existsSync('dist/pl/index.html'))
})

test('README: every file it names exists', () => {
  const paths = [...readme.matchAll(/`((?:src|scripts|test|docs|public|\.github)\/[\w./-]+)`/g)].map((m) => m[1])
  assert.ok(paths.length > 0)
  for (const p of paths) assert.ok(existsSync(p), p)
})
