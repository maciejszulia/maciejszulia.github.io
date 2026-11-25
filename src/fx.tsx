import { Suspense, lazy, useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import { animate, m, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, type MotionStyle } from 'motion/react'
import { type Content, type Lang, type SectionId } from './content.ts'
import { NAV_IDS, formatNumber } from './lib.ts'

/** Card with a cursor-following glow (CSS variables driven by Motion) and a 3D tilt of at most `tilt` degrees. */
export function Card({ className = '', tilt = 4, children }: { className?: string; tilt?: number; children: ReactNode }) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const glow = useMotionValue(0)
  const spring = { stiffness: 180, damping: 18 }
  const rotateX = useSpring(0, spring)
  const rotateY = useSpring(0, spring)
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    mx.set(px * 100)
    my.set(py * 100)
    glow.set(1)
    if (!reduce) {
      rotateY.set((px - 0.5) * 2 * tilt)
      rotateX.set((0.5 - py) * 2 * tilt)
    }
  }
  const leave = () => {
    glow.set(0)
    rotateX.set(0)
    rotateY.set(0)
  }
  const style = { '--mx': useMotionTemplate`${mx}%`, '--my': useMotionTemplate`${my}%`, '--glow': glow, rotateX, rotateY, transformPerspective: 1000 }
  // Motion owns the inline transform, so the reveal slide goes on a wrapper.
  const reveal = /\breveal\b/.test(className)
  const card = (
    <m.div className={`card ${reveal ? `h-full ${className.replace(/\breveal\b/, '')}` : className}`} onPointerMove={move} onPointerLeave={leave} style={style as unknown as MotionStyle}>
      {children}
    </m.div>
  )
  return reveal ? <div className="reveal">{card}</div> : card
}

/** The prerendered HTML holds the final number; the client counts up from zero when the number scrolls into view. */
export function Counter({ value, group, suffix, lang }: { value: number; group: boolean; suffix: string; lang: Lang }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el || reduce) return
    if (!inView) {
      el.textContent = formatNumber(0, group, lang)
      return
    }
    const run = animate(0, value, { duration: 1.6, ease: [0.2, 0.7, 0.2, 1], onUpdate: (v) => (el.textContent = formatNumber(Math.round(v), group, lang)) })
    return () => run.stop()
  }, [inView, reduce, value, group, lang])
  return (
    <>
      <span ref={ref}>{formatNumber(value, group, lang)}</span>
      {suffix}
    </>
  )
}

export function ThemeToggle({ label }: { label: string }) {
  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement
    const next = root.dataset.theme === 'light' ? 'dark' : 'light'
    const apply = () => {
      root.dataset.theme = next
      try {
        localStorage.setItem('theme', next)
      } catch {
        // Private mode: the choice lasts until reload.
      }
    }
    if (!('startViewTransition' in document) || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()
    // Circular mask that grows from the button.
    const r = e.currentTarget.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document.startViewTransition(apply).ready.then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 600, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      ),
    )
  }
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:text-fg">
      <svg className="hidden size-4 dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg className="size-4 dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
    </button>
  )
}

const press = { whileHover: { y: -2 }, whileTap: { scale: 0.97 } }

export function Btn({ href, accent = false, className = '', children }: { href: string; accent?: boolean; className?: string; children: ReactNode }) {
  return (
    <m.a href={href} className={`btn ${accent ? 'btn-accent' : ''} ${className}`} {...press}>
      {children}
    </m.a>
  )
}

export function PrintButton({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <m.button type="button" className={className} onClick={() => window.print()} {...press}>
      {children}
    </m.button>
  )
}

export function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard blocked: the address stays visible next to the button.
    }
  }
  return (
    <m.button type="button" onClick={copy} className="btn no-print" aria-live="polite" {...press}>
      {copied ? done : label}
    </m.button>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })
  return <m.div aria-hidden="true" className="mx-5 mt-1.5 h-0.5 origin-left rounded-full bg-accent" style={{ scaleX }} />
}

/** Floating pill navigation; the highlight of the active section slides with layoutId. */
export function Nav({ c }: { c: Content }) {
  const [active, setActive] = useState<SectionId | null>(null)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const id of NAV_IDS) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])
  return (
    <header className="no-print fixed inset-x-0 top-3 z-50 flex justify-center px-3">
      <div>
        <nav aria-label={c.navLabel} className="flex items-center gap-1 rounded-full border border-line bg-card/70 p-1.5 shadow-lg shadow-black/10 backdrop-blur-xl">
          <a href="#top" className="px-3 font-serif text-lg leading-none">
            MS<span className="sr-only"> Maciej Szulia</span>
          </a>
          <ul className="hidden items-center lg:flex">
            {NAV_IDS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? 'true' : undefined} className={`relative block rounded-full px-3 py-1.5 text-sm transition-colors hover:text-fg ${active === id ? 'text-fg' : 'text-muted'}`}>
                  {active === id && <m.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-fg/10" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  {c.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <a href={c.switchTo.lang === 'pl' ? '/pl/' : '/'} hrefLang={c.switchTo.lang} lang={c.switchTo.lang} aria-label={c.switchTo.name} className="rounded-full px-3 py-1.5 font-mono text-xs text-muted hover:text-fg">
            {c.switchTo.label}
          </a>
          <ThemeToggle label={c.themeLabel} />
        </nav>
        <ScrollProgress />
      </div>
    </header>
  )
}

/** Line that connects the method steps and draws itself while the section scrolls in. */
export function MethodLine() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'start 35%'] })
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute top-[23px] left-6 hidden h-0.5 w-[calc(100%-3rem)] md:block print:hidden">
      <svg viewBox="0 0 100 2" preserveAspectRatio="none" className="block size-full">
        <path d="M0 1H100" className="stroke-line" strokeWidth="2" />
        <m.path d="M0 1H100" className="stroke-accent" strokeWidth="2" style={{ pathLength: scrollYProgress }} />
      </svg>
    </div>
  )
}

/** Timeline axis that fills while the experience list scrolls past. */
export function TimelineLine() {
  const ref = useRef<HTMLSpanElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  return (
    <span ref={ref} aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-px bg-line">
      <m.span className="absolute inset-0 origin-top bg-accent print:hidden" style={{ scaleY: scrollYProgress }} />
    </span>
  )
}

const HeroCanvas = lazy(() => import('./HeroCanvas.tsx'))

/**
 * WebGL hero background. Loads only on a wide screen (900px or more) with a hover-capable pointer,
 * without prefers-reduced-motion and without Save-Data; otherwise the CSS gradient stays alone.
 */
export function HeroBackground() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    const ok = matchMedia('(min-width: 900px) and (hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches && !saveData
    if (!ok) return
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(() => setOn(true), { timeout: 3000 })
      return () => cancelIdleCallback(id)
    }
    const id = setTimeout(() => setOn(true), 300)
    return () => clearTimeout(id)
  }, [])
  return on ? (
    <Suspense fallback={null}>
      <HeroCanvas />
    </Suspense>
  ) : null
}
