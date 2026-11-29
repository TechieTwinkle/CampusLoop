import { useState } from 'react'
import Logo from '../components/Logo'
import Button from '../components/ui/Button'
import PostCard from '../components/PostCard'
import { UpcomingEvents, TrendingTags } from '../components/RightPanel'
import { CampusBuilding, Crowd } from '../components/graphics/CampusArt'
import { Marker, Paper, Sticker, Annotation, Arrow, Burst, Sparkle, Smiley, Squiggle } from '../components/graphics/Graphics'
import { Link, scrollToId, navigate } from '../router'
import { initialPosts } from '../data/mockData'

const display = 'text-[clamp(3rem,7vw,6rem)]'

function Nav() {
  const links = [
    ['features', 'Features'],
    ['preview', 'See inside'],
    ['how', 'How it works'],
  ]
  return (
    <header className="sticky top-0 z-40 border-b border-paper/15 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" aria-label="CampusLoop home page"><Logo className="text-2xl" /></Link>
        <nav aria-label="Page sections" className="hidden items-center gap-7 md:flex">
          {links.map(([id, label]) => (
            <button key={id} onClick={() => scrollToId(id)} className="link-underline text-sm font-medium">
              {label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button to="/signin" variant="ghost" size="sm">Sign in</Button>
          <Button to="/signup" variant="lime" size="sm">Join now</Button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="grain relative overflow-hidden">
      <span className="halftone pointer-events-none absolute -right-10 top-0 h-80 w-80 text-violet opacity-30" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-10 lg:grid-cols-[1.25fr_1fr] lg:pb-24 lg:pt-16">
        <div>
          <h1 className="poster-title">
            <span className="sr-only">Your campus. Your people. Your story.</span>
            <span aria-hidden="true" className="block">
              <Paper as="span" tilt={-2} className={`block w-fit max-w-full px-4 pb-1 pt-2 ${display}`}>Your campus,</Paper>
              <span className="-mt-1 ml-3 block w-fit sm:ml-10" style={{ transform: 'rotate(1.5deg)' }}>
                <Marker tone="violet" className={`!px-4 ${display}`}>Your people.</Marker>
              </span>
              <Paper as="span" tilt={-1} className={`mt-1 block w-fit max-w-full px-4 pb-1 pt-2 ${display}`}>Your story,</Paper>
            </span>
          </h1>
          <p className="mt-8 max-w-md text-lg text-paper/90">
            The student community where ideas, events, clubs and conversations come together.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button to="/signup" variant="lime" size="lg">Join your campus</Button>
            <Button variant="ghost" size="lg" onClick={() => scrollToId('preview')}>See inside</Button>
            <Annotation tilt={-7} className="ml-2 hidden text-xl leading-tight sm:inline-block">
              Study.<br />Create.<br />Connect.<br />Belong.
            </Annotation>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="photocopy relative aspect-[4/5] overflow-hidden bg-violet-deep">
            <span className="halftone absolute inset-0 text-ink opacity-30" aria-hidden="true" />
            <CampusBuilding className="absolute inset-x-0 top-0 w-full" />
            <Crowd className="absolute inset-x-4 bottom-0 w-[calc(100%-2rem)]" />
          </div>
          <Smiley className="absolute -right-3 -top-5 h-16 w-16 sm:-right-6 sm:h-20 sm:w-20" />
          <Burst className="absolute -left-4 top-1/3 h-12 w-12 text-pink" />
          <Paper tilt={-4} className="absolute -bottom-5 -left-2 px-4 py-2 sm:-left-8">
            <span className="poster-title block text-2xl leading-none sm:text-3xl">Make campus<br />happen.</span>
          </Paper>
          <Annotation tilt={5} className="absolute -top-8 left-2 text-lg leading-tight sm:left-6">
            Different ideas,<br />same campus
          </Annotation>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const words = ['Students', 'Clubs', 'Events', 'Notes', 'Hackathons', 'Open mics', 'Placements', 'Friends']
  const row = words.map((w) => (
    <span key={w} className="flex items-center gap-5 pr-5">
      <span className="poster-title text-3xl">{w}</span>
      <Sparkle className="h-5 w-5" />
    </span>
  ))
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-lime py-3 text-ink" aria-hidden="true">
      <div className="marquee-track">
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
      </div>
    </div>
  )
}

function Preview() {
  const [post, setPost] = useState(initialPosts[0])
  const toggleLike = () => setPost((p) => ({ ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) }))
  const toggleSave = () => setPost((p) => ({ ...p, saved: !p.saved }))

  return (
    <section id="preview" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20">
      <div className="flex flex-wrap items-end gap-4">
        <h2 className="poster-title text-5xl sm:text-6xl">
          <Marker tone="deep">See inside</Marker>
        </h2>
        <Annotation tilt={-4} className="text-xl">the real thing, not a mockup</Annotation>
      </div>
      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative" style={{ transform: 'rotate(-1deg)' }}>
          <PostCard post={post} onToggleLike={toggleLike} onToggleSave={toggleSave} onTagClick={() => navigate('/signup')} />
          <Sticker tone="pink" tilt={6} className="absolute -right-2 -top-4">Try the heart</Sticker>
        </div>
        <div
          className="flex flex-col gap-4"
          aria-hidden="true"
          ref={(el) => el && el.setAttribute('inert', '')}
          style={{ transform: 'rotate(1deg)' }}
        >
          <UpcomingEvents />
          <TrendingTags onTagClick={() => {}} />
        </div>
      </div>
      <p className="mt-6 text-xs text-muted">Sample posts and events. Only the heart and bookmark work in this preview.</p>
    </section>
  )
}

const features = [
  { n: '01', title: 'For students', text: 'A feed built around your classmates: share updates, trade notes, find hackathon teammates.', cls: 'bg-paper text-ink md:col-span-7', deco: <Sparkle className="absolute right-4 top-4 h-8 w-8 text-violet" /> },
  { n: '02', title: 'For clubs', text: 'Give your club or department a home with announcements, members and posts in one place.', cls: 'bg-violet-deep text-white md:col-span-5 md:mt-12', deco: <Burst className="absolute right-3 top-3 h-12 w-12 text-lime" /> },
  { n: '03', title: 'Campus events', text: 'Posters, dates and places for everything happening next: register or mark yourself interested.', cls: 'bg-lime text-ink md:col-span-5', deco: <Squiggle className="absolute right-4 top-6 h-5 w-24" /> },
  { n: '04', title: 'Only your campus', text: 'Sign-up is tied to your college email, so the people in your feed are the people on your campus.', cls: 'border-2 border-paper/60 bg-surface text-paper md:col-span-7 md:-mt-6', deco: <Sparkle className="absolute right-4 top-4 h-8 w-8 text-pink" /> },
]

function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20">
      <h2 className="poster-title text-5xl sm:text-6xl">
        Built for <Marker tone="violet">campus life</Marker>
      </h2>
      <div className="mt-12 grid gap-6 md:grid-cols-12">
        {features.map((f, i) => (
          <article key={f.n} className={`relative p-7 ${f.cls}`} style={{ transform: `rotate(${i % 2 ? 0.8 : -0.8}deg)` }}>
            {f.deco}
            <p className="font-hand text-xl opacity-80">{f.n}</p>
            <h3 className="poster-title mt-1 text-4xl">{f.title}</h3>
            <p className="mt-3 max-w-md text-base leading-relaxed">{f.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function How() {
  const steps = [
    ['1', 'Verify', 'Sign up with your college email and confirm it with a one-time code.'],
    ['2', 'Build your profile', 'Add your department and year, then follow classmates, clubs and departments.'],
    ['3', 'Join the loop', 'Post, comment, RSVP to events and keep up with what your campus is doing.'],
  ]
  return (
    <section id="how" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16">
      <Paper tilt={-0.6} className="px-6 py-14 sm:px-12">
        <h2 className="poster-title text-5xl sm:text-6xl">How it works</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map(([n, title, text]) => (
            <li key={n}>
              <span className="poster-title block text-8xl text-violet-deep">{n}</span>
              <h3 className="font-display text-xl font-extrabold uppercase">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/80">{text}</p>
            </li>
          ))}
        </ol>
      </Paper>
    </section>
  )
}

function Footer() {
  return (
    <footer className="grain relative overflow-hidden border-t border-paper/15 bg-violet-deep pt-20 text-paper">
      <span className="halftone pointer-events-none absolute inset-0 text-ink opacity-20" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <p className="poster-title text-[clamp(3.5rem,14vw,11rem)]">
          Join the <span className="text-lime">loop.</span>
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button to="/signup" variant="lime" size="lg">Create your account</Button>
          <Button to="/signin" variant="ghost" size="lg">Sign in</Button>
          <Arrow className="hidden h-12 w-24 -rotate-12 text-lime sm:block" />
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-paper/25 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <p className="max-w-md text-paper/80">
            Stay in the loop with your campus. CampusLoop is a college project: sign-in, email verification and data are simulated in this demo.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function Landing() {
  return (
    <div className="bg-ink text-paper">
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('top')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-lime focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Nav />
      <main id="top" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <Features />
        <Preview />
        <How />
      </main>
      <Footer />
    </div>
  )
}
