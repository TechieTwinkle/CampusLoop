import { Sparkle } from './graphics/Graphics'

export default function Logo({ className = '' }) {
  return (
    <span className={`relative inline-flex items-baseline font-display text-xl font-extrabold tracking-tight ${className}`}>
      Campus<span className="text-lavender">Loop</span>
      <Sparkle className="absolute -right-4 -top-1 h-3.5 w-3.5 text-lime" />
    </span>
  )
}
