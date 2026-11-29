import { useMemo, useState } from 'react'
import SearchBar from '../components/SearchBar'
import FilterTabs from '../components/FilterTabs'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import { Icon } from '../components/Icons'
import { PosterArt } from '../components/graphics/CampusArt'
import { SectionHeading, Annotation } from '../components/graphics/Graphics'
import { useData } from '../context/DataContext'
import { eventCategories } from '../data/mockData'
import { eventDateParts } from '../utils/time'

const categoryOptions = eventCategories.map((c) => ({ id: c, label: c }))

export default function Events() {
  const { events, toggleEvent } = useData()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return [...events]
      .sort((a, b) => a.date.localeCompare(b.date))
      .filter((e) => category === 'All' || e.category === category)
      .filter((e) => !q || `${e.title} ${e.place} ${e.category}`.toLowerCase().includes(q))
  }, [events, query, category])

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <SectionHeading index="03" title="Events" />
        <Annotation tilt={-3} className="text-lg">show up. be loud.</Annotation>
      </div>
      <SearchBar value={query} onChange={setQuery} placeholder="Search events or places" label="Search events" />
      <FilterTabs active={category} onChange={setCategory} options={categoryOptions} label="Event categories" />

      {visible.length === 0 ? (
        <EmptyState
          title="No events found"
          text="Try another category or search term."
          action={<Button variant="violet" size="sm" onClick={() => { setQuery(''); setCategory('All') }}>Reset</Button>}
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {visible.map((e, i) => {
            const { day, month } = eventDateParts(e.date)
            const label = e.action === 'register' ? (e.going ? 'Registered' : 'Register') : e.going ? 'Interested' : "I'm interested"
            return (
              <article key={e.id} className="border border-paper/15 bg-surface">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <PosterArt {...e.art} className="h-full w-full" />
                  <div
                    className="absolute left-3 top-3 bg-paper px-3 py-1.5 text-center text-ink"
                    style={{ transform: `rotate(${i % 2 ? 3 : -3}deg)` }}
                  >
                    <span className="block font-poster text-2xl leading-none">{day}</span>
                    <span className="block text-[10px] font-bold uppercase">{month}</span>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-ink px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide">
                    {e.category}
                  </span>
                </div>
                <div className="p-4">
                  <h2 className="font-display text-xl font-extrabold uppercase leading-tight">{e.title}</h2>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-muted"><Icon name="pin" size={14} />{e.place}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><Icon name="clock" size={14} />{e.time}</p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-xs text-muted">{e.attendees} {e.action === 'register' ? 'registered' : 'interested'}</span>
                    <Button
                      variant={e.going ? 'ghost' : 'lime'}
                      size="sm"
                      onClick={() => toggleEvent(e.id)}
                      aria-pressed={e.going}
                    >
                      {e.going && <Icon name="check" size={14} />}
                      {label}
                    </Button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </>
  )
}
