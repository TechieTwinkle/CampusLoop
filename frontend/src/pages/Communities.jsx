import { useMemo, useState } from 'react'
import SearchBar from '../components/SearchBar'
import FilterTabs from '../components/FilterTabs'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import { Icon } from '../components/Icons'
import { SectionHeading, Annotation } from '../components/graphics/Graphics'
import { useData } from '../context/DataContext'

const types = [
  { id: 'All', label: 'All' },
  { id: 'Club', label: 'Clubs' },
  { id: 'Department', label: 'Departments' },
  { id: 'Joined', label: 'Joined' },
]

function initialsOf(name) {
  return name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
}

export default function Communities() {
  const { clubs, toggleClub } = useData()
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return clubs
      .filter((c) => type === 'All' || (type === 'Joined' ? c.joined : c.type === type))
      .filter((c) => !q || `${c.name} ${c.blurb} ${c.type}`.toLowerCase().includes(q))
  }, [clubs, query, type])

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <SectionHeading index="04" title="Communities" />
        <Annotation tilt={-3} className="text-lg">find your people</Annotation>
      </div>
      <SearchBar value={query} onChange={setQuery} placeholder="Search clubs and departments" label="Search communities" />
      <FilterTabs active={type} onChange={setType} options={types} label="Community type" />

      {visible.length === 0 ? (
        <EmptyState
          title="No communities found"
          text="Try another filter or search term."
          action={<Button variant="violet" size="sm" onClick={() => { setQuery(''); setType('All') }}>Reset</Button>}
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {visible.map((c, i) => (
            <article key={c.id} className="border border-paper/15 bg-surface">
              <div className="relative flex h-24 items-end justify-between overflow-hidden px-4 pb-2 text-ink" style={{ backgroundColor: c.tone }}>
                <span className="halftone pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
                <span className="poster-title relative text-5xl" style={{ transform: `rotate(${i % 2 ? 2 : -2}deg)` }}>
                  {initialsOf(c.name)}
                </span>
                <span className="relative bg-ink px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-paper">{c.type}</span>
              </div>
              <div className="p-4">
                <h2 className="font-display text-lg font-extrabold uppercase leading-tight">{c.name}</h2>
                <p className="mt-1.5 text-sm text-muted">{c.blurb}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs text-muted"><Icon name="users" size={14} />{c.members} members</span>
                  <Button variant={c.joined ? 'ghost' : 'violet'} size="sm" onClick={() => toggleClub(c.id)} aria-pressed={c.joined}>
                    {c.joined && <Icon name="check" size={14} />}
                    {c.joined ? 'Joined' : 'Join'}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  )
}
