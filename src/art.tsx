// Illustrations of the two products; drawn in SVG instead of screenshots.

function Frame({ url }: { url: string }) {
  return (
    <>
      <rect x="0.5" y="0.5" width="479" height="299" rx="14" className="fill-bg stroke-line" />
      <path d="M0.5 36.5h479" className="stroke-line" />
      <circle cx="20" cy="18" r="4" className="fill-line" />
      <circle cx="34" cy="18" r="4" className="fill-line" />
      <circle cx="48" cy="18" r="4" className="fill-line" />
      <rect x="150" y="9" width="180" height="18" rx="9" className="fill-fg/5" />
      <text x="240" y="22" textAnchor="middle" className="fill-muted font-mono text-[10px]">
        {url}
      </text>
    </>
  )
}

export function BookingArt() {
  const stay = new Set([16, 17, 18, 19])
  return (
    <svg viewBox="0 0 480 300" className="h-auto w-full" aria-hidden="true">
      <Frame url="www.agrocamping.eu" />
      <text x="28" y="68" className="fill-fg font-serif text-[18px]">
        Lipiec / July / Juli
      </text>
      {Array.from({ length: 35 }, (_, i) => {
        const x = 28 + (i % 7) * 40
        const y = 84 + Math.floor(i / 7) * 36
        const on = stay.has(i)
        return <rect key={i} x={x} y={y} width="32" height="28" rx="7" className={on ? 'fill-accent' : 'fill-fg/5 stroke-line'} />
      })}
      <path d="M44 84v-6M164 84v-6" className="stroke-line" />
      {['PL', 'EN', 'DE'].map((l, i) => (
        <g key={l}>
          <rect x="330" y={60 + i * 34} width="122" height="26" rx="13" className={i === 0 ? 'fill-accent' : 'fill-fg/5 stroke-line'} />
          <text x="391" y={77 + i * 34} textAnchor="middle" className={`font-mono text-[11px] ${i === 0 ? 'fill-on-accent' : 'fill-muted'}`}>
            {l}
          </text>
        </g>
      ))}
      <rect x="330" y="168" width="122" height="56" rx="10" className="fill-fg/5 stroke-line" />
      <rect x="342" y="180" width="70" height="6" rx="3" className="fill-muted/50" />
      <rect x="342" y="196" width="92" height="6" rx="3" className="fill-muted/30" />
      <rect x="342" y="208" width="54" height="6" rx="3" className="fill-muted/30" />
      <rect x="330" y="236" width="122" height="34" rx="17" className="fill-fg" />
      <path d="M376 253h30m-8-6 8 6-8 6" className="stroke-bg" strokeWidth="2" fill="none" />
    </svg>
  )
}

export function PanelArt() {
  const bars = [
    [0, 1, 4],
    [0, 6, 3],
    [1, 0, 2],
    [1, 3, 5],
    [2, 2, 6],
    [3, 0, 3],
    [3, 5, 4],
    [4, 1, 2],
    [4, 4, 5],
  ]
  return (
    <svg viewBox="0 0 480 300" className="h-auto w-full" aria-hidden="true">
      <Frame url="reception / panel" />
      <rect x="0.5" y="36.5" width="96" height="263" className="fill-fg/5" />
      <path d="M96.5 36.5v263" className="stroke-line" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x="16" y={56 + i * 26} width={i === 1 ? 64 : 48 + (i % 3) * 8} height="8" rx="4" className={i === 1 ? 'fill-accent' : 'fill-muted/40'} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={112 + i * 120} y="52" width="108" height="46" rx="10" className="fill-fg/5 stroke-line" />
          <rect x={124 + i * 120} y="64" width="40" height="6" rx="3" className="fill-muted/40" />
          <rect x={124 + i * 120} y="78" width={i === 0 ? 70 : 52} height="10" rx="5" className={i === 0 ? 'fill-accent' : 'fill-fg/30'} />
        </g>
      ))}
      {Array.from({ length: 11 }, (_, d) => (
        <path key={d} d={`M${112 + d * 32}.5 114v170`} className="stroke-line" strokeDasharray="2 4" />
      ))}
      {bars.map(([row, start, len], i) => (
        <rect key={i} x={114 + start * 32} y={122 + row * 32} width={len * 32 - 6} height="20" rx="6" className={i % 3 === 0 ? 'fill-accent' : 'fill-fg/20'} />
      ))}
    </svg>
  )
}
