const markerTones = {
  violet: 'bg-violet text-paper',
  deep: 'bg-violet-deep text-paper',
  lime: 'bg-lime text-ink',
  pink: 'bg-pink text-ink',
  paper: 'bg-paper text-ink',
}

export function Marker({ children, tone = 'violet', className = '' }) {
  return <span className={`marker ${markerTones[tone]} ${className}`}>{children}</span>
}

export function Paper({ as: Tag = 'div', children, tilt = 0, className = '' }) {
  return (
    <Tag className={`torn bg-paper text-ink ${className}`} style={{ transform: `rotate(${tilt}deg)` }}>
      {children}
    </Tag>
  )
}

export function Sticker({ children, tone = 'lime', tilt = -3, className = '' }) {
  return (
    <span
      className={`inline-block px-3 py-1 font-poster text-sm uppercase tracking-wide ${markerTones[tone]} ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {children}
    </span>
  )
}

export function Annotation({ children, tilt = -4, className = '' }) {
  return (
    <span
      className={`inline-block font-hand text-lime ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {children}
    </span>
  )
}

const deco = { 'aria-hidden': true, focusable: 'false' }

export function Arrow({ className = '', color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 130 60" fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className={className} {...deco}>
      <path d="M5 46C32 8 84 4 118 34M100 20l19 15-24 8" />
    </svg>
  )
}

export function Burst({ className = '', color = 'currentColor' }) {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const r = i % 2 ? 30 : 49
    const a = (i / 24) * Math.PI * 2
    return `${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`
  }).join(' ')
  return (
    <svg viewBox="0 0 100 100" className={className} {...deco}>
      <polygon points={pts} fill={color} />
    </svg>
  )
}

export function Sparkle({ className = '', color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} {...deco}>
      <path d="M50 0 60 40 100 50 60 60 50 100 40 60 0 50 40 40Z" fill={color} />
    </svg>
  )
}

export function Squiggle({ className = '', color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 120 16" fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" className={className} {...deco}>
      <path d="M3 8c8-10 14 10 22 0s14 10 22 0 14 10 22 0 14 10 22 0 14 10 22 0" />
    </svg>
  )
}

export function Smiley({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} {...deco}>
      <circle cx="50" cy="50" r="46" fill="#D7FF3F" stroke="#0B0B12" strokeWidth="4" />
      <ellipse cx="35" cy="40" rx="6" ry="9" fill="#0B0B12" />
      <ellipse cx="65" cy="40" rx="6" ry="9" fill="#0B0B12" />
      <path d="M26 58c6 22 42 22 48 0" fill="none" stroke="#0B0B12" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function ScribbleLoop({ className = '', color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 200 80" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" className={className} {...deco}>
      <path d="M20 44C10 18 90 4 150 14c40 7 52 32 20 50C120 78 30 72 22 40c-4-16 40-30 90-28" />
    </svg>
  )
}

export function SectionHeading({ index, title, note, className = '' }) {
  return (
    <div className={className}>
      <div className="flex items-end gap-3">
        {index && <span className="font-hand text-xl leading-none text-lime">{index}</span>}
        <h1 className="font-display text-3xl font-extrabold uppercase leading-none sm:text-4xl">
          <Marker tone="deep">{title}</Marker>
        </h1>
      </div>
      {note && <p className="mt-3 max-w-xl text-sm text-muted">{note}</p>}
    </div>
  )
}
