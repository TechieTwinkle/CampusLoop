import Logo from '../components/Logo'
import { Link } from '../router'
import { Marker, Paper, Annotation, Burst, Sparkle, Arrow } from '../components/graphics/Graphics'
import { CampusBuilding } from '../components/graphics/CampusArt'

export default function AuthLayout({ lineOne, lineTwo, tagline, children }) {
  return (
    <div className="grid min-h-screen bg-ink text-paper lg:grid-cols-[1.05fr_1fr]">
      <a
        href="#form"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('form')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-lime focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to form
      </a>

      <aside className="grain relative hidden overflow-hidden border-r border-paper/15 lg:block">
        <CampusBuilding className="absolute -bottom-10 -right-16 w-[34rem] opacity-[0.16]" />
        <span className="halftone pointer-events-none absolute inset-0 text-violet opacity-25" aria-hidden="true" />
        <div className="relative z-10 flex h-full flex-col justify-between p-10">
          <Link to="/" aria-label="CampusLoop home page"><Logo className="text-2xl" /></Link>
          <div>
            <Paper tilt={-2} className="inline-block px-5 py-3">
              <span className="poster-title block text-[clamp(3rem,6vw,5.5rem)]">{lineOne}</span>
            </Paper>
            <div className="-mt-2 ml-8" style={{ transform: 'rotate(1.5deg)' }}>
              <Marker tone="violet" className="poster-title !px-5 text-[clamp(3rem,6vw,5.5rem)]">{lineTwo}</Marker>
            </div>
            <p className="mt-8 max-w-sm text-base text-paper/85">{tagline}</p>
            <div className="mt-6 flex items-center gap-3">
              <Annotation tilt={-5} className="text-2xl">Same campus. New stories.</Annotation>
              <Arrow className="h-10 w-20 text-lime" />
            </div>
          </div>
          <p className="text-xs text-muted">Stay in the loop with your campus.</p>
        </div>
        <Burst className="absolute right-10 top-10 h-16 w-16 text-lime" />
        <Sparkle className="absolute bottom-24 left-10 h-8 w-8 text-pink" />
      </aside>

      <main id="form" tabIndex={-1} className="flex flex-col justify-center bg-surface px-5 py-8 outline-none sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-6 lg:hidden">
            <Link to="/" aria-label="CampusLoop home page"><Logo /></Link>
            <p className="poster-title mt-4 text-5xl" aria-hidden="true">
              {lineOne} <Marker tone="violet" className="!px-3">{lineTwo}</Marker>
            </p>
          </div>
          {children}
        </div>
      </main>
    </div>
  )
}
