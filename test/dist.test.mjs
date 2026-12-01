// Checks the built site in dist/ (run `npm run build` first).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'

const page = { en: readFileSync('dist/index.html', 'utf8'), pl: readFileSync('dist/pl/index.html', 'utf8') }
const text = (html) => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, ' ')
const labels = (html) => [...html.matchAll(/data-label="([^"]+)"/g)].map((m) => m[1])
const files = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]))

const expected = {
  en: { role: 'Mid-level Full-Stack Developer & AI Engineer', sections: ['Work', 'Method', 'Open source', 'Stack', 'Experience', 'Education and languages', 'Contact'] },
  pl: { role: 'Full-stack developer poziomu mid i inżynier AI', sections: ['W produkcji', 'Jak pracuję', 'Kod publiczny', 'Technologie', 'Doświadczenie', 'Wykształcenie i języki', 'Kontakt'] },
}

test('the content is in the prerendered HTML', () => {
  for (const lang of ['en', 'pl']) {
    const t = text(page[lang])
    for (const s of ['Maciej Szulia', expected[lang].role, 'AgroCamping', 'CoreMedia', 'BEL-POL', 'Pakomat.pl', 'maciej.szulia@gmail.com', ...expected[lang].sections]) {
      assert.ok(t.includes(s), `${lang}: missing "${s}"`)
    }
    assert.match(page[lang], new RegExp(`<html lang="${lang}"`))
    assert.deepEqual(labels(page[lang]), expected[lang].sections)
  }
})

test('no content is hidden by an inline style', () => {
  for (const html of Object.values(page)) {
    for (const m of html.matchAll(/style="([^"]*)"/g)) {
      assert.doesNotMatch(m[1], /opacity:\s*0(?![.\d])|visibility:\s*hidden/, m[0])
    }
  }
})

test('each language version uses its own labels', () => {
  assert.doesNotMatch(text(page.en), /[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/, 'en has Polish characters')
  for (const s of expected.pl.sections) assert.ok(!labels(page.en).includes(s))
  for (const s of expected.en.sections) assert.ok(!labels(page.pl).includes(s), `pl has the English label "${s}"`)
})

test('no asset comes from another host', () => {
  const own = /^(https:\/\/maciejszulia\.github\.io\/|\/(?!\/)|data:|#|[a-z0-9._-]+\.(?:css|js|woff2?|png|svg)$)/i
  for (const f of files('dist').filter((f) => /\.(html|css)$/.test(f))) {
    const src = readFileSync(f, 'utf8').replace(/"data:[^"]*"|'data:[^']*'/g, '""')
    const refs = [
      ...[...src.matchAll(/\ssrc="([^"]+)"/g)].map((m) => m[1]),
      ...[...src.matchAll(/<link\b[^>]*>/g)].filter((m) => !/rel="(canonical|alternate)"/.test(m[0])).map((m) => (m[0].match(/href="([^"]+)"/) || [])[1]),
      ...[...src.matchAll(/url\(\s*['"]?([^'")]+)/g)].map((m) => m[1]),
    ].filter(Boolean)
    for (const r of refs) assert.match(r, own, `${f}: foreign asset ${r}`)
  }
})

// Optional: SITE_BANNED_WORDS holds a comma-separated list of words that must not appear; the list lives outside the repository.
// A word matches as a whole word; a trailing "*" makes it a word stem.
const banned = (process.env.SITE_BANNED_WORDS || '').split(',').map((w) => w.trim()).filter(Boolean)
const escape = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const bannedRe = banned.length
  ? new RegExp(banned.map((w) => (w.endsWith('*') ? `\\b${escape(w.slice(0, -1))}` : `\\b${escape(w)}\\b`)).join('|'), 'i')
  : /(?!)/
const personal = [/\+48/, /\b\d{3}[ -]\d{3}[ -]\d{3}\b/, /\b\d{2}\.\d{2}\.\d{4}\b/, /date of birth|data urodzenia|birthDate/i]

test('dist and the repository files hold no personal data and no banned word', () => {
  const tracked = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' }).split('\n').filter((f) => f && !/(^|\/)package-lock\.json$|\.(png|jpe?g|woff2?|ico)$/.test(f))
  for (const f of [...files('dist').filter((f) => /\.(html|css|js|txt|xml)$/.test(f)), ...tracked]) {
    let src
    try { src = readFileSync(f, 'utf8') } catch { continue }
    assert.doesNotMatch(src, bannedRe, `${f} names a banned word`)
    if (f === 'test/dist.test.mjs') continue // holds the patterns, not data
    for (const re of personal) assert.doesNotMatch(src, re, `${f} matches ${re}`)
  }
})
