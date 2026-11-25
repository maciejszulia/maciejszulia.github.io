import { useEffect } from 'react'
import { SECTION_IDS, type Lang } from './content.ts'

export const NAV_IDS = SECTION_IDS.filter((id) => id !== 'education')

export function formatNumber(value: number, group: boolean, lang: Lang): string {
  // Default grouping: en-US gives 2,000; pl-PL leaves 4-digit numbers ungrouped (2000).
  return group ? value.toLocaleString(lang === 'pl' ? 'pl-PL' : 'en-US') : String(value)
}

/** Adds .in to every .reveal element when it enters the viewport. */
export function useReveal() {
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('ready')
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/** Smooth scrolling with Lenis, loaded on demand and never under prefers-reduced-motion. */
export function useSmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let lenis: { destroy(): void } | undefined
    let dead = false
    import('lenis').then(({ default: Lenis }) => {
      if (!dead) lenis = new Lenis({ autoRaf: true, anchors: true })
    })
    return () => {
      dead = true
      lenis?.destroy()
    }
  }, [])
}
