const gradients = [
  'from-[#8B5CF6] to-[#6366F1]',
  'from-[#A78BFA] to-[#EC4899]',
  'from-[#7C3AED] to-[#0EA5E9]',
  'from-[#C084FC] to-[#F472B6]',
]

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export default function Avatar({ name, size = 44, isClub = false }) {
  const index = name.length % gradients.length
  return (
    <div
      className={`flex shrink-0 items-center justify-center bg-gradient-to-br font-semibold text-white ${gradients[index]} ${
        isClub ? 'rounded-xl' : 'rounded-full'
      }`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden="true"
    >
      {initials(name)}
    </div>
  )
}
