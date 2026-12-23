import type { ReactNode } from 'react'
import { EMAIL, LINKS, type Content, type SectionId, type Tool } from './content.ts'

const NAV: SectionId[] = ['systems', 'offer', 'tools', 'history', 'contact']

function Section({ id, c, children }: { id: SectionId; c: Content; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="wrap">
      <h2 id={`${id}-h`}>{c.headings[id]}</h2>
      {children}
    </section>
  )
}

function Tools({ items }: { items: Tool[] }) {
  return (
    <dl className="tools">
      {items.map((t) => (
        <div key={t.name}>
          <dt>
            <a href={t.href}>{t.name}</a>
          </dt>
          <dd>{t.text}</dd>
        </div>
      ))}
    </dl>
  )
}

/** src/board.ts puts the clock in and marks the next job; without JavaScript the board is a plain timetable. */
function Board({ b }: { b: Content['board'] }) {
  return (
    <section className="board" aria-labelledby="board-h" data-board>
      <h2 id="board-h">{b.title}</h2>
      <p className="clock" data-clock={b.clock} data-next={b.next}>
        {b.zone}
      </p>
      <dl className="daily">
        {b.daily.map((d) => (
          <div key={d.at} data-at={d.at}>
            <dt>{d.at}</dt>
            <dd>{d.text}</dd>
          </div>
        ))}
      </dl>
      <dl className="cyclic">
        {b.cyclic.map((d) => (
          <div key={d.every}>
            <dt>{d.every}</dt>
            <dd>{d.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default function App({ c }: { c: Content }) {
  return (
    <>
      <a href="#main" className="skip">
        {c.skip}
      </a>
      <header className="wrap top">
        <p>
          <strong>Maciej Szulia</strong>
          <span>{c.role}</span>
        </p>
        <nav aria-label={c.navLabel}>
          {NAV.map((id) => (
            <a key={id} href={`#${id}`}>
              {c.nav[id]}
            </a>
          ))}
          <a href={c.switchTo.path} lang={c.switchTo.lang} hrefLang={c.switchTo.lang}>
            {c.switchTo.name}
          </a>
        </nav>
      </header>

      <main id="main">
        <div className="wrap hero">
          <div>
            <h1>{c.headline}</h1>
            <p className="lead">{c.lead}</p>
            <p className="actions">
              <a className="button" href={`mailto:${EMAIL}`}>
                {c.cta.mail}
              </a>
              <a href="#systems">{c.cta.systems}</a>
            </p>
          </div>
          <Board b={c.board} />
        </div>

        <Section id="systems" c={c}>
          {c.systems.map((s) => (
            <article key={s.name} className="system">
              <div>
                <h3>{s.name}</h3>
                {s.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                {s.link && <a href={s.link.href}>{s.link.label}</a>}
              </div>
              <figure>
                <a href={s.shot.src}>
                  <img src={s.shot.src} width={s.shot.width} height={s.shot.height} alt={s.shot.alt} loading="lazy" />
                </a>
                <figcaption>{s.shot.note}</figcaption>
              </figure>
            </article>
          ))}
        </Section>

        <Section id="offer" c={c}>
          <table className="offer">
            <thead>
              <tr>
                {c.offer.columns.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.offer.rows.map((r) => (
                <tr key={r.now}>
                  <td data-label={c.offer.columns[0]}>{r.now}</td>
                  <td data-label={c.offer.columns[1]}>{r.then}</td>
                  <td data-label={c.offer.columns[2]}>{r.href ? <a href={r.href}>{r.proof}</a> : r.proof}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        <Section id="tools" c={c}>
          <p className="intro">{c.tools.intro}</p>
          <Tools items={c.tools.items} />
          <h3>
            <a href={LINKS.allenstein}>{c.tools.more.title}</a>
          </h3>
          <p>{c.tools.more.intro}</p>
          <Tools items={c.tools.more.items} />
        </Section>

        <Section id="history" c={c}>
          <p className="intro">{c.history.intro}</p>
          <dl className="tools">
            {c.history.jobs.map((j) => (
              <div key={j.company}>
                <dt>{j.company}</dt>
                <dd>{j.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" c={c}>
          <p className="intro">{c.contact.text}</p>
          <p>
            <a className="mail" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </p>
          <p>
            {c.contact.languages} <a href={LINKS.linkedin}>LinkedIn</a>, <a href={LINKS.github}>GitHub</a>
          </p>
        </Section>
      </main>

      <footer className="wrap">
        <p>Maciej Szulia, {c.footer.place}</p>
        <p>
          <a href={LINKS.siteRepo}>{c.footer.source}</a>
        </p>
        <p>
          {c.footer.built}: {__BUILD_DATE__}
        </p>
      </footer>
    </>
  )
}
