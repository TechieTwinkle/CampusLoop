import { useId } from 'react'

function Rays({ bg, fg, accent }) {
  const n = 18
  const tris = Array.from({ length: n }, (_, i) => {
    const a1 = (i / n) * Math.PI * 2
    const a2 = ((i + 0.5) / n) * Math.PI * 2
    const R = 420
    const p = (a) => `${(200 + Math.cos(a) * R).toFixed(0)},${(150 + Math.sin(a) * R).toFixed(0)}`
    return <polygon key={i} points={`200,150 ${p(a1)} ${p(a2)}`} fill={fg} opacity="0.9" />
  })
  return (
    <>
      <rect width="400" height="300" fill={bg} />
      {tris}
      <circle cx="200" cy="150" r="58" fill={accent} stroke={fg} strokeWidth="5" />
      <path d="M176 150l20 22 30-44" fill="none" stroke={fg} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

function Bars({ bg, fg, accent }) {
  const hs = [90, 150, 210, 120, 240, 170, 100, 200, 140, 80]
  return (
    <>
      <rect width="400" height="300" fill={bg} />
      {hs.map((h, i) => (
        <rect key={i} x={20 + i * 37} y={300 - h} width="24" height={h} fill={i % 3 === 0 ? accent : fg} />
      ))}
      <circle cx="320" cy="70" r="34" fill="none" stroke={accent} strokeWidth="6" />
      <circle cx="320" cy="70" r="10" fill={accent} />
    </>
  )
}

function Dots({ bg, fg, accent }) {
  const dots = []
  for (let y = 0; y < 11; y++) {
    for (let x = 0; x < 15; x++) {
      const d = Math.hypot(x - 7, y - 5)
      const r = Math.max(1.2, 13 - d * 1.9)
      dots.push(<circle key={`${x}-${y}`} cx={14 + x * 26} cy={14 + y * 27} r={r} fill={fg} />)
    }
  }
  return (
    <>
      <rect width="400" height="300" fill={bg} />
      {dots}
      <circle cx="300" cy="82" r="30" fill={accent} stroke={fg} strokeWidth="4" />
    </>
  )
}

function Grid({ bg, fg, accent }) {
  const lines = []
  for (let i = 1; i < 10; i++) {
    lines.push(<line key={`h${i}`} x1="0" x2="400" y1={i * 30} y2={i * 30} stroke={fg} strokeOpacity="0.28" strokeWidth="1.5" />)
    lines.push(<line key={`v${i}`} y1="0" y2="300" x1={i * 40} x2={i * 40} stroke={fg} strokeOpacity="0.28" strokeWidth="1.5" />)
  }
  return (
    <>
      <rect width="400" height="300" fill={bg} />
      {lines}
      <rect x="62" y="86" width="276" height="128" fill={accent} stroke={fg} strokeWidth="5" />
      <text x="200" y="182" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="92" fill={bg === accent ? fg : '#0B0B12'}>
        {'</>'}
      </text>
    </>
  )
}

function Building({ bg, fg, accent, uid }) {
  const blocks = [
    [20, 120, 90, 180],
    [118, 70, 110, 230],
    [236, 100, 70, 200],
    [312, 140, 70, 160],
  ]
  return (
    <>
      <defs>
        <pattern id={`w${uid}`} width="16" height="20" patternUnits="userSpaceOnUse">
          <rect x="3" y="4" width="8" height="11" fill={bg} />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={bg} />
      <circle cx="318" cy="64" r="34" fill={accent} />
      {blocks.map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill={fg} />
          <rect x={x + 6} y={y + 10} width={w - 12} height={h - 20} fill={`url(#w${uid})`} />
        </g>
      ))}
      <rect y="292" width="400" height="8" fill={fg} />
    </>
  )
}

const variants = { rays: Rays, bars: Bars, dots: Dots, grid: Grid, building: Building }

export function PosterArt({ variant = 'dots', bg, fg, accent, className = '' }) {
  const uid = useId().replace(/:/g, '')
  const Variant = variants[variant] ?? Dots
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <Variant bg={bg} fg={fg} accent={accent} uid={uid} />
    </svg>
  )
}

export function CampusBuilding({ className = '' }) {
  const rows = Array.from({ length: 7 })
  const cols = Array.from({ length: 6 })
  return (
    <svg viewBox="0 0 520 520" className={className} aria-hidden="true" focusable="false">
      <rect x="40" y="170" width="440" height="300" fill="#F4F0E8" />
      <rect x="215" y="40" width="90" height="140" fill="#F4F0E8" />
      <polygon points="205,44 260,6 315,44" fill="#F4F0E8" />
      <rect x="236" y="62" width="48" height="12" fill="#0B0B12" />
      {rows.map((_, r) =>
        cols.map((_, c) => (
          <g key={`${r}-${c}`}>
            <rect x={66 + c * 34} y={192 + r * 38} width="20" height="24" fill="#0B0B12" />
            <rect x={282 + c * 34} y={192 + r * 38} width="20" height="24" fill="#0B0B12" />
          </g>
        )),
      )}
      <rect x="226" y="380" width="68" height="90" fill="#0B0B12" />
      <rect x="40" y="466" width="440" height="10" fill="#0B0B12" />
      <circle cx="90" cy="150" r="36" fill="#8B5CF6" />
      <circle cx="450" cy="130" r="26" fill="#8B5CF6" />
    </svg>
  )
}

export function Crowd({ className = '' }) {
  const person = (x, scale, fill) => (
    <g transform={`translate(${x} 0) scale(${scale})`} fill={fill}>
      <circle cx="60" cy="40" r="26" />
      <rect x="28" y="70" width="64" height="120" rx="22" />
      <rect x="18" y="82" width="22" height="70" rx="8" />
      <rect x="80" y="82" width="22" height="70" rx="8" />
    </g>
  )
  return (
    <svg viewBox="0 0 400 220" className={className} aria-hidden="true" focusable="false">
      {person(10, 1, '#8B5CF6')}
      {person(130, 1.1, '#F4F0E8')}
      {person(260, 1, '#A78BFA')}
    </svg>
  )
}
