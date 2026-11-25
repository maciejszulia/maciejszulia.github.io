import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { LazyMotion } from 'motion/react'
import { EMAIL, LINKS, type Content, type SectionId } from './content.ts'
import { BookingArt, PanelArt } from './art.tsx'
import { Btn, Card, CopyButton, Counter, HeroBackground, MethodLine, Nav, PrintButton, TimelineLine } from './fx.tsx'
import { useReveal, useSmoothScroll } from './lib.ts'

const ORDER: SectionId[] = ['work', 'method', 'code', 'stack', 'experience', 'education', 'contact']

function Section({ id, c, children, className = '' }: { id: SectionId; c: Content; children: ReactNode; className?: string }) {
  const n = String(ORDER.indexOf(id) + 1).padStart(2, '0')
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-32 ${className}`}>
      <h2 id={`${id}-h`} data-label={c.nav[id]} className="reveal mb-10 flex items-baseline gap-4 md:mb-16">
        <span className="font-mono text-xs tracking-[0.18em] text-accent">{n} /</span>
        <span className="font-serif text-4xl leading-none md:text-6xl">{c.nav[id]}</span>
        <span aria-hidden="true" className="h-px flex-1 self-center bg-line" />
      </h2>
      {children}
    </section>
  )
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="inline size-[0.6em] align-baseline" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  )
}

function Hero({ c }: { c: Content }) {
  let i = 0
  return (
    <section id="top" aria-labelledby="name" className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
      <div aria-hidden="true" className="hero-glow absolute inset-0 -z-20" />
      <HeroBackground />
      <div className="mx-auto w-full max-w-6xl px-4 pt-32 pb-16 sm:px-6 md:pb-24">
        <p className="label">{c.role}</p>
        <h1 id="name" className="mt-5 font-serif text-[clamp(3.6rem,12vw,10.5rem)] leading-[0.88] tracking-tight">
          Maciej <em className="text-accent">Szulia</em>
        </h1>
        <p className="mt-8 font-serif text-[clamp(1.55rem,3.6vw,2.9rem)] leading-[1.15]">
          {c.manifesto.map((line) => (
            <span key={line} className="block">
              {line.split(' ').map((w, wi) => (
                <Fragment key={wi}>
                  <span className="word" style={{ '--i': i++ } as CSSProperties}>
                    {w}
                  </span>{' '}
                </Fragment>
              ))}
            </span>
          ))}
        </p>
        <p className="mt-8 max-w-2xl text-base text-muted md:text-lg">{c.intro}</p>
        <p className="mt-6 flex items-center gap-3 font-mono text-xs text-muted sm:text-sm">
          <span className="pulse shrink-0" aria-hidden="true" />
          {c.availability}
        </p>
        <div className="no-print mt-8 flex flex-wrap gap-3">
          <Btn accent href={`mailto:${EMAIL}`}>
            {c.cta.email}
          </Btn>
          <Btn href={LINKS.github}>
            {c.cta.github} <Arrow />
          </Btn>
          <PrintButton className="btn">{c.cta.pdf}</PrintButton>
        </div>
      </div>
    </section>
  )
}

function Facts({ c }: { c: Content }) {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <ul className="grid grid-cols-2 border-y border-line md:grid-cols-4 print:grid-cols-4">
        {c.facts.map((f, i) => (
          <li key={f.label} className={`reveal px-2 py-8 sm:px-6 ${i % 2 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}>
            <p className="font-serif text-5xl leading-none tabular-nums md:text-6xl">
              <Counter value={f.value} group={f.group} suffix={f.suffix} lang={c.lang} />
            </p>
            <p className="mt-3 font-mono text-xs leading-relaxed text-muted">{f.label}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Work({ c }: { c: Content }) {
  return (
    <Section id="work" c={c}>
      <div className="grid gap-6">
        {c.work.map((w, i) => (
          <Card key={w.name} tilt={1.5} className="reveal grid gap-8 overflow-hidden p-6 md:grid-cols-[1fr_1.1fr] md:p-10">
            <div className="flex flex-col">
              <p className="label">{w.tag}</p>
              <h3 className="mt-4 font-serif text-3xl break-words sm:text-4xl md:text-5xl">
                {w.href ? (
                  <a href={w.href} className="transition-colors hover:text-accent">
                    {w.name} <Arrow />
                  </a>
                ) : (
                  w.name
                )}
              </h3>
              <p className="mt-4 max-w-md text-lg text-muted">{w.text}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                {w.points.map((p) => (
                  <li key={p} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="print:hidden">{i === 0 ? <BookingArt /> : <PanelArt />}</div>
          </Card>
        ))}
      </div>
    </Section>
  )
}

function Method({ c }: { c: Content }) {
  return (
    <Section id="method" c={c}>
      <div className="relative">
        <MethodLine />
        <ol className="grid gap-12 md:grid-cols-3 md:gap-8 print:grid-cols-3 print:gap-4">
          {c.method.map((m) => (
            <li key={m.step} className="reveal">
              <span className="relative z-10 grid size-12 place-items-center rounded-full border border-line bg-bg font-mono text-sm text-accent">{m.step}</span>
              <h3 className="mt-6 font-serif text-3xl">{m.title}</h3>
              <p className="mt-3 max-w-sm text-muted">{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <a href={LINKS.skills} className="reveal mt-14 inline-flex items-center gap-2 border-b border-line pb-1 font-mono text-sm transition-colors hover:border-accent hover:text-accent">
        {c.methodLink} <Arrow />
      </a>
    </Section>
  )
}

function Code({ c }: { c: Content }) {
  return (
    <Section id="code" c={c}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-4 print:gap-2">
        {c.repos.map((r) => (
          <li key={r.name} className="reveal">
            <Card className="flex h-full flex-col p-6">
              <svg viewBox="0 0 16 16" className="size-5 text-accent" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                <path d="M3 2.5h8.5v11H4.5A1.5 1.5 0 0 1 3 12V2.5ZM3 12a1.5 1.5 0 0 1 1.5-1.5h7" />
              </svg>
              <h3 className="mt-5 font-mono text-sm font-medium break-all">
                <a href={`${LINKS.github}/${r.name}`} className="after:absolute after:inset-0 after:rounded-[20px] hover:text-accent">
                  {r.name}
                </a>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{r.description}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Stack({ c }: { c: Content }) {
  const track = (hidden: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {c.marquee.map((t, i) => (
        <li key={t} className={i % 2 ? 'italic text-muted' : ''}>
          {t}
        </li>
      ))}
    </ul>
  )
  return (
    <Section id="stack" c={c}>
      <div className="grid gap-4 md:grid-cols-3 print:grid-cols-3 print:gap-2">
        {c.stackGroups.map((g) => (
          <Card key={g.name} className="reveal p-6 md:p-8">
            <h3 className="label">{g.name}</h3>
            <p className="mt-4 text-lg leading-relaxed">{g.items}</p>
          </Card>
        ))}
      </div>
      <div className="marquee no-print mt-14 font-serif text-4xl whitespace-nowrap md:text-6xl">
        {track(false)}
        {track(true)}
      </div>
    </Section>
  )
}

function Experience({ c }: { c: Content }) {
  return (
    <Section id="experience" c={c}>
      <div className="relative">
        <TimelineLine />
        <ol className="space-y-14 print:space-y-3">
          {c.jobs.map((j) => (
            <li key={j.company} className="reveal relative grid gap-3 pl-10 md:grid-cols-[190px_1fr] md:gap-10 print:grid-cols-[120px_1fr] print:gap-4">
              <span aria-hidden="true" className="absolute top-1.5 left-0 size-[15px] rounded-full border border-accent bg-bg" />
              <p className="font-mono text-xs leading-relaxed text-muted md:text-sm">
                {j.period}
                <br />
                {j.place}
              </p>
              <div>
                <h3 className="font-serif text-3xl leading-tight">{j.company}</h3>
                <p className="mt-1 font-medium text-accent">{j.role}</p>
                <p className="mt-3 max-w-2xl text-muted">{j.text}</p>
                {j.tech && <p className="mt-3 font-mono text-xs text-muted">{j.tech}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

function Education({ c }: { c: Content }) {
  const e = c.education
  return (
    <Section id="education" c={c}>
      <div className="grid gap-4 md:grid-cols-2 print:grid-cols-2 print:gap-2">
        <Card className="reveal p-6 md:p-8">
          <p className="label">{e.years}</p>
          <h3 className="mt-4 font-serif text-3xl leading-tight">{e.degree}</h3>
          <p className="mt-3 text-muted">{e.school}</p>
          <p className="mt-2 text-muted">{e.extra}</p>
        </Card>
        <Card className="reveal p-6 md:p-8">
          <h3 className="label">{c.languagesLabel}</h3>
          <ul className="mt-4 space-y-1 font-serif text-3xl leading-tight">
            {c.languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-sm text-muted">{c.certificate}</p>
        </Card>
      </div>
    </Section>
  )
}

function Contact({ c }: { c: Content }) {
  const links = [
    ['LinkedIn', LINKS.linkedin],
    ['GitHub', LINKS.github],
    ['GitLab', LINKS.gitlab],
  ]
  return (
    <Section id="contact" c={c}>
      <p className="reveal font-serif text-[clamp(3rem,10vw,8.5rem)] leading-[0.9] italic">{c.contact.heading}</p>
      <p className="reveal mt-6 text-lg text-muted">{c.contact.text}</p>
      <div className="reveal mt-10 flex flex-wrap items-center gap-3">
        <Btn accent className="text-base" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </Btn>
        <CopyButton text={EMAIL} label={c.contact.copy} done={c.contact.copied} />
      </div>
      <ul className="reveal mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-sm">
        {links.map(([name, href]) => (
          <li key={name}>
            <a href={href} className="inline-flex items-center gap-1 border-b border-line pb-0.5 hover:border-accent hover:text-accent">
              {name} <Arrow />
            </a>
          </li>
        ))}
        <li className="no-print">
          <PrintButton className="border-b border-line pb-0.5 hover:border-accent hover:text-accent">{c.contact.print}</PrintButton>
        </li>
      </ul>
    </Section>
  )
}

function Footer({ c }: { c: Content }) {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-3 px-4 py-10 font-mono text-xs text-muted sm:px-6 md:grid-cols-3">
        <p>© {__BUILD_DATE__.slice(0, 4)} Maciej Szulia</p>
        <p>{c.footer.tools}</p>
        <p className="md:text-right">
          {c.footer.built} {__BUILD_DATE__}
          <br />
          <a href={LINKS.siteRepo} className="underline decoration-line underline-offset-4 hover:text-accent">
            {c.footer.source}
          </a>
        </p>
      </div>
      <p aria-hidden="true" className="giant no-print bg-gradient-to-b from-fg/25 to-fg/0 bg-clip-text text-center font-serif whitespace-nowrap text-transparent select-none">
        Maciej <em>Szulia</em>
      </p>
    </footer>
  )
}

const loadFeatures = () => import('./motion-features.ts').then((r) => r.default)

export default function App({ c }: { c: Content }) {
  useReveal()
  useSmoothScroll()
  return (
    <LazyMotion features={loadFeatures} strict>
      <a href="#main" className="no-print sr-only rounded-full bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70]">
        {c.skip}
      </a>
      <div aria-hidden="true" className="backdrop" />
      <div aria-hidden="true" className="grain" />
      <Nav c={c} />
      <main id="main">
        <Hero c={c} />
        <Facts c={c} />
        <Work c={c} />
        <Method c={c} />
        <Code c={c} />
        <Stack c={c} />
        <Experience c={c} />
        <Education c={c} />
        <Contact c={c} />
      </main>
      <Footer c={c} />
    </LazyMotion>
  )
}
