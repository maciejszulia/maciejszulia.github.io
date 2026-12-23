// Checks the built site in dist/ (run `npm run build` first).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'

const page = { en: readFileSync('dist/index.html', 'utf8'), pl: readFileSync('dist/pl/index.html', 'utf8') }
const plain = (html) => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, ' ')
const headings = (html) => [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => plain(m[1]).trim())
const times = (html) => [...html.matchAll(/data-at="([^"]+)"/g)].map((m) => m[1])
const files = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]))

const expected = {
  en: {
    role: 'Information systems & AI Engineer',
    headings: ['A day of the campsite system', 'Systems already at work', 'What I can do in your company', 'Tools for working with AI agents', 'Experience', 'Contact'],
  },
  pl: {
    role: 'Inżynier systemów informatycznych i AI',
    headings: ['Doba systemu na kempingu', 'Systemy, które już pracują', 'Co mogę zrobić w Twojej firmie', 'Narzędzia do pracy z agentami AI', 'Doświadczenie', 'Kontakt'],
  },
}

test('the whole content is in the prerendered HTML', () => {
  for (const lang of ['en', 'pl']) {
    const t = plain(page[lang])
    for (const s of ['Maciej Szulia', expected[lang].role, 'www.agrocamping.eu', 'dotacjoner.pl', 'pullrequest-sandbox', 'maciej.szulia@gmail.com']) {
      assert.ok(t.includes(s), `${lang}: missing "${s}"`)
    }
    assert.match(page[lang], new RegExp(`<html lang="${lang}"`))
    assert.deepEqual(headings(page[lang]), expected[lang].headings)
  }
  assert.doesNotMatch(plain(page.en), /[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/, 'en has Polish characters')
})

test('the timetable is in order and the same in both languages', () => {
  assert.deepEqual(times(page.en), times(page.pl))
  assert.ok(times(page.en).length > 0)
  for (const t of times(page.en)) assert.match(t, /^([01]\d|2[0-3]):[0-5]\d$/)
  assert.deepEqual(times(page.en), [...times(page.en)].sort())
})

test('the page loads no framework', () => {
  const js = files('dist').filter((f) => f.endsWith('.js'))
  assert.ok(js.length > 0)
  assert.ok(js.reduce((sum, f) => sum + statSync(f).size, 0) < 5_000, js.join(', '))
})

test('every image exists and has a size and a description', () => {
  for (const html of Object.values(page)) {
    for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
      const attr = (name) => (img.match(new RegExp(`\\s${name}="([^"]+)"`)) || [])[1]
      assert.ok(attr('alt') && attr('width') && attr('height'), img)
      assert.ok(statSync(join('dist', attr('src'))).size > 0, img)
    }
  }
})

test('no asset comes from another host', () => {
  const own = /^(https:\/\/maciejszulia\.github\.io\/|\/(?!\/)|data:|#|[a-z0-9._-]+\.(?:css|js|woff2?|png|svg|webp)$)/i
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
  const tracked = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' }).split('\n').filter((f) => f && !/(^|\/)package-lock\.json$|\.(png|jpe?g|webp|woff2?|ico)$/.test(f))
  for (const f of [...files('dist').filter((f) => /\.(html|css|js|txt|xml)$/.test(f)), ...tracked]) {
    let src
    try { src = readFileSync(f, 'utf8') } catch { continue }
    assert.doesNotMatch(src, bannedRe, `${f} names a banned word`)
    if (f === 'test/dist.test.mjs') continue // holds the patterns, not data
    for (const re of personal) assert.doesNotMatch(src, re, `${f} matches ${re}`)
  }
})
