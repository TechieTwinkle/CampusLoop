const tones = [
  'bg-violet text-ink',
  'bg-lime text-ink',
  'bg-pink text-ink',
  'bg-cobalt text-paper',
  'bg-lavender text-ink',
]

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export default function Avatar({ name, size = 44, isClub = false, className = '' }) {
  const tone = tones[name.length % tones.length]
  return (
    <div
      className={`flex shrink-0 items-center justify-center font-display font-extrabold ${tone} ${
        isClub ? 'rounded-sm' : 'rounded-full'
      } ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden="true"
    >
      {initials(name)}
    </div>
  )
}
