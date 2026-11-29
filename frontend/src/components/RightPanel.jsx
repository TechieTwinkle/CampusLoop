import { Icon } from './Icons'
import Avatar from './Avatar'
import { Link } from '../router'
import { eventDateParts } from '../utils/time'
import { trendingTags } from '../data/mockData'
import { useData } from '../context/DataContext'
import { useTagNavigation } from '../hooks/useTagNavigation'

function Card({ title, action, children }) {
  return (
    <section className="border border-paper/15 bg-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-display text-sm font-extrabold uppercase tracking-wide">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export function UpcomingEvents() {
  const { events } = useData()
  const upcoming = [...events].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3)
  return (
    <Card
      title="Upcoming events"
      action={
        <Link to="/app/events" className="link-underline text-xs font-semibold text-lime">
          See all
        </Link>
      }
    >
      <ul className="flex flex-col gap-3">
        {upcoming.map((event) => {
          const { day, month } = eventDateParts(event.date)
          return (
            <li key={event.id} className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center bg-paper text-ink">
                <span className="font-poster text-xl leading-none">{day}</span>
                <span className="text-[10px] font-bold uppercase">{month}</span>
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{event.title}</p>
                <p className="flex items-center gap-1 truncate text-xs text-muted">
                  <Icon name="pin" size={12} />
                  {event.place} · {event.time}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

export function TrendingTags({ onTagClick }) {
  return (
    <Card title="Trending on campus">
      <ul className="flex flex-col gap-0.5">
        {trendingTags.map((item) => (
          <li key={item.tag}>
            <button
              onClick={() => onTagClick(item.tag)}
              className="flex w-full items-center justify-between px-2 py-1.5 text-left hover:bg-paper/10"
            >
              <span className="text-sm font-semibold text-lavender">#{item.tag}</span>
              <span className="text-xs text-muted">{item.posts} posts</span>
            </button>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export function SuggestedClubs() {
  const { clubs, toggleClub } = useData()
  const suggestions = clubs.filter((c) => c.type === 'Club' && !c.joined).slice(0, 3)
  return (
    <Card
      title="Suggested clubs"
      action={
        <Link to="/app/communities" className="link-underline text-xs font-semibold text-lime">
          See all
        </Link>
      }
    >
      {suggestions.length === 0 ? (
        <p className="text-sm text-muted">You have joined every suggested club.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {suggestions.map((club) => (
            <li key={club.id} className="flex items-center gap-3">
              <Avatar name={club.name} size={40} isClub />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{club.name}</p>
                <p className="text-xs text-muted">{club.members} members</p>
              </div>
              <button
                onClick={() => toggleClub(club.id)}
                className="bg-violet-deep px-3 py-1 text-xs font-bold text-white hover:bg-violet"
              >
                Join
              </button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default function RightPanel() {
  const onTagClick = useTagNavigation()
  return (
    <aside className="sticky top-0 hidden h-screen w-80 shrink-0 flex-col gap-4 overflow-y-auto px-4 py-6 xl:flex">
      <UpcomingEvents />
      <TrendingTags onTagClick={onTagClick} />
      <SuggestedClubs />
    </aside>
  )
}
